import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { extractText } from "unpdf";

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://ibiphhuzkijiagdjnscu.supabase.co";
const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImliaXBoaHV6a2lqaWFnZGpuc2N1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NjUzNDksImV4cCI6MjExNDA0MTM0OX0.2qFE15eKJMXmOUaEtP7xrqEJh95npnT0pNyN0Pl-AkQ";

const ROLE_KEYWORDS = [
  "Vice-President",
  "Vice President",
  "General Secretary",
  "Assistant Organizing Secretary",
  "Assistant Organizational Secretary",
  "Organizing Secretary",
  "Organizational Secretary",
  "Assistant Human Resource Secretary",
  "Assistant HR Secretary",
  "Human Resource Secretary",
  "HR Secretary",
  "Assistant Public Relation Secretary",
  "Assistant PR Secretary",
  "Public Relation Secretary",
  "PR Secretary",
  "Branding & Marketing Secretary",
  "Branding and Marketing Secretary",
  "Assistant Content Creation Secretary",
  "Content Creation Secretary",
  "Research and Development Secretary",
  "Research & Development Secretary",
  "Assistant IT Secretary",
  "IT Secretary",
  "Finance Secretary",
  "Fund Raising Secretary",
  "Director of Entrepreneurship",
  "Assistant Director of Cultural & Wellbeing",
  "Director of Cultural & Wellbeing",
  "Director of Photography",
  "Director",
  "Assistant Director",
  "Executive Member",
  "General Member",
  "Founding Advisor",
  "Founding Adviser",
  "Advisor",
  "Adviser",
  "Co-Founder",
  "Founder",
  "President",
  "Secretary",
  "Treasurer",
];

const DEPT_CODES =
  /\b(MKT|AIS|FE|IR|CSE|EEE(?:\(C\))?|PS|ECO|ENG|PSY|THM|HIS|ACCE|F&B|MGT|PAD|AGR|STAT|LAW|PHR|BMB|ES|MATH|PHY|CHEM|SOC|BGE|CE|ARCH|Marketing|Management|Economics|English|Psychology|History|Statistics|Finance\s*&\s*Banking|Political\s*Science|International\s*Relations)\b/i;

const SESSION_REGEX = /\b(20\d{2}\s*[-–]\s*\d{2,4})\b/;
const CLUB_ID_REGEX = /\b(GSTUCC[-/]\d{2,4}[-/]\w+|BSMRSTUCC[-/]\d{2,4}[-/]\w+)\b/i;

const SKIP_LINE =
  /^(gstu career club|bsmrstu career club|gopalganj science|executive committee|committee list|sl\.?\s*no|serial|name\s+designation|page\s+\d+|join and grow|www\.|https?:|email:|phone:|date:)/i;

interface ParsedRow {
  name: string;
  position: string;
  department: string;
  session: string;
  clubId: string;
}

function parseCommitteeText(rawText: string): ParsedRow[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter((l) => l.length >= 3);

  const rows: ParsedRow[] = [];
  const seen = new Set<string>();

  for (const originalLine of lines) {
    if (SKIP_LINE.test(originalLine)) continue;

    // Strip leading serial numbers like "01.", "1)", "#1"
    let line = originalLine.replace(/^(?:#?\d{1,3}[.)\-:\s]+)+/, "").trim();
    if (line.length < 3 || /^\d+$/.test(line)) continue;

    let clubId = "";
    const idMatch = line.match(CLUB_ID_REGEX);
    if (idMatch) {
      clubId = idMatch[1].trim();
      line = line.replace(idMatch[0], " ").trim();
    }

    let session = "";
    const sessMatch = line.match(SESSION_REGEX);
    if (sessMatch) {
      session = sessMatch[1].replace(/\s+/g, "").replace("–", "-");
      line = line.replace(sessMatch[0], " ").trim();
    }

    let department = "";
    const deptMatch = line.match(DEPT_CODES);
    if (deptMatch) {
      department = deptMatch[1].trim();
      line = line.replace(deptMatch[0], " ").trim();
    }

    let position = "";
    for (const kw of ROLE_KEYWORDS) {
      const re = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
      const m = line.match(re);
      if (m) {
        position = kw;
        line = line.replace(re, " ").trim();
        break;
      }
    }

    // If pipe/comma/dash separated without matched keyword
    let name = line;
    if (!position) {
      const sepSplit = line.split(/\s*[|–—-]\s*|\s*,\s*/).map((s) => s.trim()).filter(Boolean);
      if (sepSplit.length >= 2) {
        name = sepSplit[0];
        position = sepSplit[1];
      }
    }

    // Clean punctuation around extracted name
    name = name
      .replace(/^[\s\-–—:|,()•·]+|[\s\-–—:|,()•·]+$/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();

    if (name.length < 3 || name.length > 70) continue;
    // Must contain at least two letters and not be purely header/noise
    if (!/[a-zA-Z]{2,}/.test(name)) continue;
    if (!position && !department && !session) continue;

    const key = `${name.toLowerCase()}|${(position || "Executive Member").toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);

    rows.push({
      name,
      position: position || "Executive Member",
      department,
      session,
      clubId,
    });
  }

  return rows;
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.replace(/^Bearer\s+/i, "").trim();

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: userData, error: userErr } = await supabase.auth.getUser(token);
    if (userErr || !userData.user?.email) {
      return NextResponse.json({ error: "Invalid session" }, { status: 401 });
    }

    const { data: isAdmin } = await supabase.rpc("is_gstucc_admin");
    if (!isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "Please select a PDF file." }, { status: 400 });
    }
    if (file.size > 12 * 1024 * 1024) {
      return NextResponse.json({ error: "PDF file must be under 12 MB." }, { status: 400 });
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const { text } = await extractText(bytes, { mergePages: true });
    const rawText = String(text ?? "");

    if (!rawText.trim()) {
      return NextResponse.json(
        {
          error:
            "This PDF appears to be a scanned image with no selectable text. You can upload it as the Official Pad Image or paste names directly.",
        },
        { status: 422 }
      );
    }

    const parsed = parseCommitteeText(rawText);
    const formattedLines = parsed
      .map((r) =>
        [r.name, r.position, r.department, r.session, r.clubId]
          .join(" | ")
          .replace(/(\s*\|\s*)+$/, "")
      )
      .join("\n");

    return NextResponse.json({
      count: parsed.length,
      formattedText: formattedLines,
      rawPreview: rawText.slice(0, 1200),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to parse PDF" },
      { status: 500 }
    );
  }
}
