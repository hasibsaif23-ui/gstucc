import {
  ABOUT_GSTU_INFO,
  CLUB_HISTORY_MILESTONES,
  CLUB_IDENTITY,
  CLUB_MISSION_POINTS,
  CLUB_PRINCIPLES,
  CLUB_WINGS,
  MANDATORY_STATS,
} from "@/data/organization";
import {
  ADVISORY_COUNCIL,
  EXECUTIVE_COMMITTEE_2025_26,
  FOUNDING_BODY,
  PAST_LEADERS,
} from "@/data/committee";
import { DEFAULT_DIRECTORY_MEMBERS } from "@/data/previousCommittees";
import { FEATURED_EVENTS, PROGRAMS_2026_CALENDAR } from "@/data/events";
import { CLUB_NOTICES } from "@/data/notices";
import { ROADMAP_TIMELINE, STRATEGIC_PILLARS } from "@/data/roadmap";
import { CLUB_PARTNERS, COMPANY_PARTNERS, NOTABLE_SESSION_PARTNERS } from "@/data/partners";
import { CONSTITUTION_ARTICLES } from "@/data/governance";

export const JOIN_CLUB_GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScPCJRezxyo2ghYlzYzZGKeSL2TLlmULxtK6xZi0b-dgkhZDg/viewform";

export type ChatTopic =
  | "greeting"
  | "join"
  | "committee"
  | "advisors"
  | "founders"
  | "wings"
  | "blog"
  | "roadmap"
  | "notices"
  | "events"
  | "partners"
  | "stats"
  | "constitution"
  | "about_club"
  | "about_gstu"
  | "contact"
  | "fallback";

export interface ChatbotActionLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ChatbotReply {
  text: string;
  links?: ChatbotActionLink[];
  followUps?: string[];
  topic: ChatTopic;
}

export interface ChatConversationContext {
  lastTopic?: ChatTopic;
  turnCount?: number;
}

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "from",
  "have",
  "about",
  "what",
  "when",
  "where",
  "which",
  "does",
  "club",
  "gstucc",
  "gstu",
  "career",
  "tell",
  "know",
  "please",
  "give",
  "want",
  "show",
  "more",
  "info",
  "details",
]);

function extractKeywords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

function buildContactReply(intro: string, topic: ChatTopic = "contact"): ChatbotReply {
  return {
    topic,
    text:
      `${intro}\n\n` +
      `• Email: ${CLUB_IDENTITY.contacts.primaryEmail}\n` +
      `• Phone: ${CLUB_IDENTITY.contacts.officialPhone}\n` +
      `• Facebook: facebook.com/gstucc.org\n` +
      `• LinkedIn: linkedin.com/company/gstu-career-club-gstucc\n` +
      `• YouTube: youtube.com/@gstucareerclub\n` +
      `• Campus: ${CLUB_IDENTITY.contacts.location}`,
    links: [
      { label: "Contact & Collaborate", href: "/contact" },
      { label: "Official Facebook Page", href: CLUB_IDENTITY.contacts.facebookUrl, external: true },
    ],
    followUps: ["How do I join the club?", "Upcoming events & Job Fair"],
  };
}

function buildHonestUnavailableReply(q: string): ChatbotReply {
  if (/(fee|cost|tk|bdt|taka|price|payment|bkash|nagad|registration fee|টাকা|ফি)/.test(q)) {
    return {
      topic: "fallback",
      text:
        "Registration fees depend on each recruitment cycle or individual workshop, and we only publish active fee details when a specific notice opens. Because I don't want to give you an outdated number, please check our latest Facebook posts or message our team directly to confirm the current fee.",
      links: [
        { label: "Open Join Page", href: "/join" },
        { label: "Message on Facebook", href: CLUB_IDENTITY.contacts.facebookUrl, external: true },
        { label: "Check Notice Board", href: "/#notices" },
      ],
      followUps: ["How do I join GSTUCC?", "See latest notices"],
    };
  }

  if (/(certificate|verify|id card|transcript|result|selected|merit list|viva date|deadline|last date)/.test(q)) {
    return {
      topic: "fallback",
      text:
        "I don't have access to live participant lists, personal certificate status, or unpublished viva schedules here. Our organizing team handles those directly on Facebook and email—reach out with your name, department, and event title and they'll help you quickly:\n\n" +
        `• Email: ${CLUB_IDENTITY.contacts.primaryEmail}\n` +
        `• Phone: ${CLUB_IDENTITY.contacts.officialPhone}`,
      links: [
        { label: "Notice Board", href: "/#notices" },
        { label: "Official Facebook Page", href: CLUB_IDENTITY.contacts.facebookUrl, external: true },
        { label: "Contact Page", href: "/contact" },
      ],
      followUps: ["Official contact info", "Upcoming 2026–27 events"],
    };
  }

  return buildContactReply(
    "I don't have that exact detail in our club records yet, and I don't want to guess. Your best bet is to check in directly with our team—they reply quickly on Facebook and Gmail:",
    "fallback"
  );
}

export function answerClubQuestion(
  rawQuery: string,
  context: ChatConversationContext = {}
): ChatbotReply {
  const q = rawQuery.trim().toLowerCase();
  const { lastTopic, turnCount = 0 } = context;

  if (!q) {
    return {
      topic: "greeting",
      text: "Hey there! Ask me anything about GSTU Career Club—like how to become a member, who leads the club, our six wings, upcoming programs, or how to partner with us.",
      followUps: ["How do I join?", "What are the 6 wings?", "Upcoming Job Fair"],
    };
  }

  // 1. Gratitude / Closing
  if (/^(thanks|thank you|thx|ty|tysm|dhonnobad|ধন্যবাদ|okay thanks|ok thanks|great thanks|bye|goodbye|allah hafez|see you)\b/.test(q) && q.length < 48) {
    const isBye = /(bye|goodbye|allah hafez|see you)/.test(q);
    return {
      topic: lastTopic ?? "greeting",
      text: isBye
        ? "Allah Hafez! Feel free to drop back in anytime you have a question about GSTU Career Club. Hope to see you at our next campus session!"
        : "You're very welcome! If anything else comes to mind—about joining, our wings, upcoming events, or reaching the team—just ask.",
      followUps: ["Explore all events", "Join the Club page"],
    };
  }

  // 2. Greetings / Bot Identity
  if (
    (/^(hi|hello|hey|salam|assalamu|aoa|good morning|good afternoon|good evening|hlw|kemon|how are you|ki khobor|হ্যালো|সালাম)\b/.test(q) &&
      q.length < 42) ||
    /(who are you|what can you do|what are you|help me|তুমি কে)/.test(q)
  ) {
    const opener =
      turnCount > 0
        ? "Happy to help! Here are a few things I can look up for you right away:"
        : `Assalamu Alaikum! Welcome to ${CLUB_IDENTITY.name}. I can help you find real club details quickly—no hunting through pages needed:`;
    return {
      topic: "greeting",
      text:
        `${opener}\n\n` +
        "• How to join as a General Member & the Google Form link\n" +
        "• Current 2025–26 Committee, Previous Committees (2017–2025), and Find Membership search\n" +
        "• Six specialized wings, Blog articles, and weekly skill sessions\n" +
        "• Upcoming 2026–27 roadmap, past events, and official notices\n" +
        "• Corporate collaborations and contact channels",
      links: [
        { label: "Join the Club", href: "/join" },
        { label: "Explore Events", href: "/events" },
      ],
      followUps: ["How do I join?", "Who is the President & GS?", "What are the 6 wings?"],
    };
  }

  // 3. Contextual follow-ups ("tell me more", "what else", "how do I apply", "where", "who else")
  if (
    lastTopic &&
    /^(tell me more|more info|more details|what else|anything else|more|aro bolo|আরো বলো|details please|and who else|next)\b/.test(q)
  ) {
    if (lastTopic === "committee") {
      const secretaries = EXECUTIVE_COMMITTEE_2025_26.filter((m) => m.tier === "secretariat").slice(0, 6);
      return {
        topic: "committee",
        text:
          `Alongside the Executive Board, our Secretariat handles daily club operations. A few of the serving Secretaries include:\n\n` +
          secretaries.map((m) => `• ${m.position}: ${m.name} (${m.department ?? "GSTU"})`).join("\n") +
          `\n\nYou can browse all ${EXECUTIVE_COMMITTEE_2025_26.length} members with their official portrait cards on the Committee page.`,
        links: [{ label: "View Full Committee Roster", href: "/committee" }],
        followUps: ["Who are the Faculty Advisors?", "Past Presidents & GS"],
      };
    }
    if (lastTopic === "roadmap") {
      const laterItems = ROADMAP_TIMELINE.slice(5, 10);
      return {
        topic: "roadmap",
        text:
          "Looking further into 2027, our roadmap continues with:\n\n" +
          laterItems.map((r) => `• ${r.date}: ${r.title}`).join("\n") +
          "\n\nThe full 13-month schedule wraps up in December 2027 with Departmental Research Workshops & Roundtables.",
        links: [{ label: "See Complete 13-Month Roadmap", href: "/initiatives" }],
        followUps: ["Check latest notices", "How do I collaborate?"],
      };
    }
    if (lastTopic === "wings") {
      return {
        topic: "join",
        text:
          "Once you join GSTU Career Club as a General Member, you can participate in sessions across any of our six wings—from weekly Spoken English circles and debate workshops to research clinics and startup fairs.",
        links: [
          { label: "Join the Club", href: "/join" },
          { label: "Explore Six Wings", href: "/#wings" },
        ],
        followUps: ["Open Google Form", "Upcoming events"],
      };
    }
    if (lastTopic === "events") {
      const moreEvents = FEATURED_EVENTS.slice(4, 9);
      return {
        topic: "events",
        text:
          "A few more highlights from our event archive:\n\n" +
          moreEvents.map((e) => `• ${e.title} (${e.date})`).join("\n") +
          `\n\nYou can search all ${PROGRAMS_2026_CALENDAR.length} programs from 2026 and historical milestones going back to 2017 on our Events page.`,
        links: [{ label: "Browse All Events", href: "/events" }],
        followUps: ["Upcoming 2026–27 Roadmap", "Latest Notices"],
      };
    }
  }

  // 4. Direct lookup of any Executive Committee member, Advisor, Founder, or Past Leader by name
  const queryWords = extractKeywords(q);
  const matchedEC = EXECUTIVE_COMMITTEE_2025_26.filter((m) => {
    const fullLower = m.name.toLowerCase();
    if (q.includes(fullLower)) return true;
    const tokens = fullLower.split(/\s+/).filter((t) => t.length >= 4 && !["islam", "rahman", "hasan", "ahmed", "khan", "akter", "khatun"].includes(t));
    return tokens.some((tok) => queryWords.includes(tok) || q.includes(tok));
  });
  if (matchedEC.length > 0 && matchedEC.length <= 4) {
    const lines = matchedEC.map(
      (m) =>
        `• ${m.name} — ${m.position}${m.department ? ` (${m.department}${m.batch ? `, ${m.batch}` : ""})` : ""}${m.note ? ` · ${m.note}` : ""}`
    );
    return {
      topic: "committee",
      text:
        matchedEC.length === 1
          ? `Here's what we have in the 2025–26 Executive Committee roster:\n\n${lines[0]}`
          : `I found ${matchedEC.length} matching members in our 2025–26 Executive Committee:\n\n${lines.join("\n")}`,
      links: [{ label: "View Full Committee Roster", href: "/committee" }],
      followUps: ["Who is the President & GS?", "Who are the Advisors?"],
    };
  }

  const matchedAdvisors = ADVISORY_COUNCIL.filter((a) => {
    const tokens = a.name.toLowerCase().split(/\s+/).filter((t) => t.length >= 4 && !["islam", "hossain"].includes(t));
    return q.includes(a.name.toLowerCase()) || tokens.some((tok) => queryWords.includes(tok));
  });
  if (matchedAdvisors.length > 0 && matchedAdvisors.length <= 3) {
    return {
      topic: "advisors",
      text: `From our Faculty Advisory Council:\n\n${matchedAdvisors
        .map((a) => `• ${a.name} — ${a.role}${a.note ? ` (${a.note})` : ""}`)
        .join("\n")}`,
      links: [{ label: "Committee & Advisors", href: "/committee" }],
      followUps: ["Who is on the Executive Board?", "About GSTU Career Club"],
    };
  }

  const matchedPastMembers = DEFAULT_DIRECTORY_MEMBERS.filter((m) => {
    if (m.memberType !== "previous_committee") return false;
    const fullLower = m.name.toLowerCase();
    if (q.includes(fullLower)) return true;
    const tokens = fullLower
      .split(/\s+/)
      .filter((t) => t.length >= 4 && !["islam", "rahman", "hasan", "ahmed", "khan", "akter", "khatun", "hossain"].includes(t));
    return tokens.length > 0 && tokens.some((tok) => queryWords.includes(tok));
  }).slice(0, 4);

  if (matchedPastMembers.length > 0) {
    return {
      topic: "committee",
      text:
        `Found in our Previous Executive Committees archive:\n\n` +
        matchedPastMembers
          .map(
            (m) =>
              `• ${m.name} — ${m.position} (${m.committeeTerm}${m.department ? `, ${m.department}` : ""})`
          )
          .join("\n"),
      links: [
        { label: "Find Membership on Homepage", href: "/#find-membership" },
        { label: "View Previous Committees", href: "/committee#previous-committees" },
      ],
      followUps: ["Current Executive Board", "Find a club member"],
    };
  }

  // 5. Join / Membership / Form / Recruitment / Eligibility (English + Banglish + Bangla)
  if (
    /(join|member|membership|apply|registration|form|recruit|\bgm\b|viva|eligibility|freshers can|first year|1st year|kivabe join|সদস্য|ভর্তি|যোগ দিতে|জয়েন)/.test(q) &&
    !/(fee|cost|tk|bdt|taka|টাকা|ফি)/.test(q)
  ) {
    return {
      topic: "join",
      text:
        `Students from any department and academic year at GSTU are welcome to join ${CLUB_IDENTITY.name}.\n\n` +
        "Here's how it works:\n" +
        "1. Submit our official Membership Google Form.\n" +
        "2. Attend the General Member viva and orientation when the intake opens.\n" +
        "3. Start participating in workshops, competitions, and any of our 6 specialized wings.",
      links: [
        { label: "Open Join the Club Page", href: "/join" },
        { label: "Membership Google Form", href: JOIN_CLUB_GOOGLE_FORM_URL, external: true },
      ],
      followUps: ["What are the 6 wings?", "When is the next event?", "Official contact info"],
    };
  }

  // 6. Committee / Roles / Advisors / Founders / Past Leaders
  if (
    /(president|vice|vp|general secretary|\bgs\b|secretary|executive|committee|board|leader|advisor|adviser|founder|past|former|previous president|প্রেসিডেন্ট|সভাপতি|কমিটি)/.test(q)
  ) {
    if (/(advisor|adviser|teacher|faculty|স্যার|উপদেষ্টা)/.test(q)) {
      return {
        topic: "advisors",
        text:
          `Our Club Advisory Council has ${ADVISORY_COUNCIL.length} faculty mentors guiding GSTU Career Club:\n\n` +
          ADVISORY_COUNCIL.map((a) => `• ${a.name} (${a.role})`).join("\n"),
        links: [{ label: "Committee & Advisors", href: "/committee" }],
        followUps: ["Who is on the Executive Board?", "Founding history"],
      };
    }
    if (/(founder|founded by|past|previous|former|alumni leader|প্রতিষ্ঠাতা|আগের কমিটি)/.test(q)) {
      return {
        topic: "founders",
        text:
          `You can view our complete Previous Executive Committees archive (2024–25, 2023–24, 2022–23, 2021–22, and the 2017–21 Founding Body) directly on the Committee page.\n\nFormer Presidents & General Secretaries (2021–2025):\n` +
          PAST_LEADERS.map((p) => `• ${p.name} — ${p.role} (${p.term})`).join("\n") +
          `\n\nClub Founders (April 19, 2017 · ${FOUNDING_BODY.length} founding members): ${FOUNDING_BODY.slice(0, 3).map((f) => `${f.name} (${f.title})`).join(", ")}, and ${FOUNDING_BODY.length - 3} Co-Founders.`,
        links: [
          { label: "View Previous Committees", href: "/committee#previous-committees" },
          { label: "Find Membership Directory", href: "/committee#find-membership" },
        ],
        followUps: ["Current Executive Board", "Find a club member"],
      };
    }

    // Specific non-board secretary/director role search (e.g., "who is the IT secretary", "finance secretary", "PR secretary", "HR secretary")
    const asksBoardCombo =
      (/(president|vice|vp)/.test(q) && /(\bgs\b|general secretary)/.test(q)) ||
      /(committee|board|leader|executive)/.test(q);

    if (!asksBoardCombo) {
      const normalizedQ = q
        .replace(/\bgs\b/g, "general secretary")
        .replace(/\bvp\b/g, "vice-president");

      const specificRoleMatches = EXECUTIVE_COMMITTEE_2025_26.filter((m) => {
        const posLower = m.position.toLowerCase();
        if (normalizedQ.includes(posLower)) return true;
        if (posLower === "general secretary" && normalizedQ.includes("general secretary")) return true;
        if (posLower === "president" && /\bpresident\b/.test(normalizedQ) && !normalizedQ.includes("vice")) return true;
        const posWords = extractKeywords(posLower).filter((w) => !["secretary", "assistant", "director", "member"].includes(w));
        return posWords.length > 0 && posWords.some((pw) => pw.length >= 2 && normalizedQ.includes(pw));
      });

      if (specificRoleMatches.length > 0 && specificRoleMatches.length <= 4) {
        return {
          topic: "committee",
          text:
            `Here's who holds that role in the 2025–26 Executive Committee:\n\n` +
            specificRoleMatches
              .map(
                (m) =>
                  `• ${m.position}: ${m.name}${m.department ? ` (${m.department}${m.batch ? `, ${m.batch}` : ""})` : ""}`
              )
              .join("\n"),
          links: [{ label: "Browse Full 38-Member Roster", href: "/committee" }],
          followUps: ["Who is the President & GS?", "Tell me more"],
        };
      }
    }

    const board = EXECUTIVE_COMMITTEE_2025_26.filter((m) => m.tier === "executive-board");
    return {
      topic: "committee",
      text:
        `The 2025–26 Executive Committee (${EXECUTIVE_COMMITTEE_2025_26.length} members total) is led by:\n\n` +
        board.map((m) => `• ${m.position}: ${m.name} (${m.department}, ${m.batch})`).join("\n") +
        "\n\nYou can also ask me about any specific secretary, wing director, or member by name.",
      links: [{ label: "View Full Committee Roster", href: "/committee" }],
      followUps: ["Tell me more", "Who are the Advisors?", "Past Presidents & GS"],
    };
  }

  // 6b. Find Membership Directory / Member Search
  if (/(find member|membership detail|search member|member list|club id|directory|verify member|মেম্বার খুঁজ|সদস্য তালিকা)/.test(q)) {
    return {
      topic: "committee",
      text:
        "You can look up any current committee member, previous committee member (2017–2025), or faculty advisor right on the Homepage (just below the Executive Board section) or on the Committee page.\n\nEnter a Name, Club ID, Department (MKT, AIS, FE, IR, CSE, etc.), Faculty, Session, or Designation—and click any matching card to view their Name, Designation, and Committee Year / Session popup.",
      links: [
        { label: "Find Membership on Homepage", href: "/#find-membership" },
        { label: "View Previous Committees", href: "/committee#previous-committees" },
      ],
      followUps: ["Current Executive Board", "How do I join?"],
    };
  }

  // 6c. Blog & Career Articles
  if (/(blog|article|story|stories|guide|cv tips|read|ব্লগ)/.test(q)) {
    return {
      topic: "blog",
      text:
        "Our GSTU Career Club Blog publishes practical career guides, workshop takeaways, presentation tips, and undergraduate research advice written by our wings and mentors.\n\nYou'll find the featured articles right between our Wings and Collaborations sections on the homepage, or browse the complete archive on the Blog page.",
      links: [
        { label: "Browse Club Blog", href: "/blog" },
        { label: "Homepage Blog Section", href: "/#blog" },
      ],
      followUps: ["What are the 6 wings?", "Upcoming 2026–27 Roadmap"],
    };
  }

  // 7. Collaborate / Sponsor / Partnerships
  if (/(collaborat|partner|sponsor|company|corporate|alliance|mou|tie up|host a session|workshop together|কোলাব|পার্টনার)/.test(q)) {
    const companies = COMPANY_PARTNERS.slice(0, 6)
      .map((c) => c.name)
      .join(", ");
    const clubs = CLUB_PARTNERS.slice(0, 5)
      .map((c) => c.name)
      .join(", ");
    return {
      topic: "partners",
      text:
        "We work with 50+ companies, training institutes, and university clubs across Bangladesh.\n\n" +
        `• Corporate & Training Partners include: ${companies}, along with session guests from ${NOTABLE_SESSION_PARTNERS.slice(0, 4).join(", ")}.\n` +
        `• University & Campus Club Allies include: ${clubs}.\n\n` +
        "Interested in hosting a campus hiring drive, workshop, or joint event? Reach our partnership desk directly on Gmail or Facebook.",
      links: [
        { label: "Collaborate with GSTUCC", href: "/contact" },
        { label: "See All Collaborations", href: "/partnerships" },
      ],
      followUps: ["Official contact info", "Upcoming 2026–27 Roadmap"],
    };
  }

  // 8. Six Specialized Wings & Schools
  if (
    /(wing|wings|school|entrepreneurship|spoken english|ielts|research|publication|debate|public speaking|cultural|wellbeing|mental|foreign affairs|উইং)/.test(q)
  ) {
    const matchedWing = CLUB_WINGS.find(
      (w) =>
        (q.includes("entrepreneur") && w.code === "W.01") ||
        ((q.includes("spoken") || q.includes("english") || q.includes("ielts")) && w.code === "W.02") ||
        ((q.includes("research") || q.includes("publish") || q.includes("thesis") || q.includes("phd")) && w.code === "W.03") ||
        ((q.includes("debate") || q.includes("speaking") || q.includes("presentation")) && w.code === "W.04") ||
        ((q.includes("cultural") || q.includes("wellbeing") || q.includes("mental")) && w.code === "W.05") ||
        ((q.includes("foreign") || q.includes("corporate") || q.includes("study abroad")) && w.code === "W.06")
    );
    if (matchedWing) {
      return {
        topic: "wings",
        text:
          `${matchedWing.name} (${matchedWing.code} · ${matchedWing.status}):\n` +
          `${matchedWing.focus}\n\nNotable activities:\n` +
          matchedWing.highlights.map((h) => `• ${h}`).join("\n"),
        links: [{ label: "Explore All 6 Wings", href: "/#wings" }],
        followUps: ["Show all 6 wings", "How do I join?"],
      };
    }
    return {
      topic: "wings",
      text:
        "GSTU Career Club runs six active wings and schools so students can focus on the skills they care about most:\n\n" +
        CLUB_WINGS.map((w) => `• ${w.code} ${w.name} — ${w.focus}`).join("\n"),
      links: [{ label: "Explore Six Wings", href: "/#wings" }],
      followUps: ["Tell me about Spoken English Wing", "How do I join?"],
    };
  }

  // 9. Upcoming Events / Strategic Roadmap 2026–2027
  if (/(upcoming|roadmap|future|plan|2027|next event|job fair|hackathon|bcs|initiative|কবে হবে|সামনে)/.test(q)) {
    const nextFive = ROADMAP_TIMELINE.slice(0, 5)
      .map((r) => `• ${r.date}: ${r.title}`)
      .join("\n");
    return {
      topic: "roadmap",
      text:
        `Our 13-month roadmap (December 2026 – December 2027) spans ${STRATEGIC_PILLARS.length} strategic pillars. Here's what's lined up first:\n\n` +
        `${nextFive}\n\n` +
        "For exact registration dates as each event opens, keep an eye on our Notice Board and Facebook page.",
      links: [
        { label: "Explore 13-Month Roadmap", href: "/initiatives" },
        { label: "Check Notice Board", href: "/#notices" },
      ],
      followUps: ["Tell me more", "How do I join?", "See past events"],
    };
  }

  // 10. Notices & Announcements
  if (/(notice|circular|announcement|pinned|update|news|নোটিশ)/.test(q)) {
    const pinned = CLUB_NOTICES.filter((n) => n.group === "pinned")
      .map((n) => `• ${n.title} (${n.date} · ${n.venue})`)
      .join("\n");
    return {
      topic: "notices",
      text:
        `Here are our current pinned notices on the Notice Board:\n\n${pinned}\n\n` +
        "You can switch between Pinned, Latest, and Oldest posts—or filter by section—right on the homepage Notice Board.",
      links: [{ label: "Open Notice Board", href: "/#notices" }],
      followUps: ["Upcoming 2026–27 Roadmap", "How do I join?"],
    };
  }

  // 11. Events, Workshops, Seminars, Competitions
  if (/(event|program|workshop|seminar|competition|fpc|mindscape|blockchain|fair|session|\bcv\b|resume|ai literacy|counselling|linkedin|ca |cma|ইভেন্ট)/.test(q)) {
    const searchWords = extractKeywords(q).filter(
      (w) => !["event", "events", "program", "programs", "workshop", "seminar", "competition", "session", "past", "recent", "latest"].includes(w)
    );

    if (searchWords.length > 0) {
      const specificMatches = FEATURED_EVENTS.filter((e) =>
        searchWords.some(
          (w) =>
            e.title.toLowerCase().includes(w) ||
            e.summary.toLowerCase().includes(w) ||
            e.speakerOrPartner.toLowerCase().includes(w)
        )
      ).slice(0, 3);

      if (specificMatches.length > 0) {
        return {
          topic: "events",
          text:
            `Here's what I found in our event archive:\n\n` +
            specificMatches
              .map((e) => `• ${e.title} (${e.date} · ${e.venue})\n  ${e.summary}`)
              .join("\n\n"),
          links: [{ label: "Browse All Events", href: "/events" }],
          followUps: ["Upcoming 2026–27 Roadmap", "Tell me more"],
        };
      }

      const calMatches = PROGRAMS_2026_CALENDAR.filter((p) =>
        searchWords.some(
          (w) =>
            p.title.toLowerCase().includes(w) ||
            p.facilitator.toLowerCase().includes(w) ||
            p.pillar.toLowerCase().includes(w)
        )
      ).slice(0, 3);

      if (calMatches.length > 0) {
        return {
          topic: "events",
          text:
            `Found in our 2026 Activity Log:\n\n` +
            calMatches.map((p) => `• ${p.title} (${p.timeline}) — ${p.facilitator}`).join("\n"),
          links: [{ label: "Open 2026 Activity Log", href: "/events" }],
          followUps: ["Upcoming 2026–27 Roadmap", "Browse all events"],
        };
      }
    }

    const latestFive = FEATURED_EVENTS.slice(0, 5)
      .map((e) => `• ${e.title} (${e.date})`)
      .join("\n");
    return {
      topic: "events",
      text:
        `Since 2017, GSTU Career Club has hosted 500+ programs—including workshops, corporate talks, job fairs, and competitions. Recent highlights include:\n\n` +
        `${latestFive}\n\n` +
        "Click any event photo on the website to open its full details popup, or search by keyword on our Events page.",
      links: [
        { label: "Browse All Events", href: "/events" },
        { label: "Upcoming 2026–27 Roadmap", href: "/initiatives" },
      ],
      followUps: ["Tell me more", "Upcoming Job Fair", "Latest Notices"],
    };
  }

  // 12. Stats / Impact Numbers
  if (/(stat|how many|member count|alumni|impact|number|5000|3000|500|কতজন)/.test(q)) {
    return {
      topic: "stats",
      text:
        `Since our founding on ${CLUB_IDENTITY.foundedDate}, GSTU Career Club has grown to:\n\n` +
        MANDATORY_STATS.map((s) => `• ${s.value} ${s.label} — ${s.caption}`).join("\n"),
      links: [{ label: "Read Our Story", href: "/about" }],
      followUps: ["What are the 6 wings?", "How do I join?"],
    };
  }

  // 13. Constitution / Rules / Principles / Mission / Vision
  if (/(constitution|rule|policy|article|principle|mission|vision|tagline|motto|সংবিধান|নিয়ম)/.test(q)) {
    return {
      topic: "constitution",
      text:
        `${CLUB_IDENTITY.name} is a non-profit, non-political student organization guided by its official Constitution (${CONSTITUTION_ARTICLES.length} article sections covering membership, wings, elections, finances, and conduct).\n\n` +
        `• Tagline: "${CLUB_IDENTITY.tagline}"\n` +
        `• Core Principles: ${CLUB_PRINCIPLES.join(", ")}\n` +
        `• Key Focus: ${CLUB_MISSION_POINTS.slice(0, 2).join(" ")}`,
      links: [{ label: "Read Club Constitution", href: "/constitution" }],
      followUps: ["How do I join?", "Who is on the Executive Board?"],
    };
  }

  // 14. About GSTU / About Club / History
  if (/(about|history|when founded|established|origin|story|gstu|university|gopalganj|campus|acre|faculty|department|কবে প্রতিষ্ঠিত)/.test(q)) {
    if (/(gstu|university|gopalganj|campus|acre|faculty|department)/.test(q) && !q.includes("career club")) {
      return {
        topic: "about_gstu",
        text:
          `${ABOUT_GSTU_INFO.title} (Est. ${ABOUT_GSTU_INFO.established}, ${ABOUT_GSTU_INFO.campusArea}, ${ABOUT_GSTU_INFO.location}):\n\n` +
          `${ABOUT_GSTU_INFO.paragraphs[0]}\n\n${ABOUT_GSTU_INFO.paragraphs[1]}`,
        links: [{ label: "About Club & About GSTU", href: "/about" }],
        followUps: ["About GSTU Career Club", "How do I join?"],
      };
    }
    return {
      topic: "about_club",
      text:
        `${CLUB_IDENTITY.aboutText}\n\n` +
        `Founded on ${CLUB_IDENTITY.foundedDate} (${CLUB_HISTORY_MILESTONES[0].title}), the club now brings together 5,000+ members, 3,000+ alumni, 500+ programs, and 50+ collaborations.`,
      links: [{ label: "Read Full Club Story", href: "/about" }],
      followUps: ["What are the 6 wings?", "Executive Committee 2025–26"],
    };
  }

  // 15. Direct Contact Details
  if (/(contact|email|gmail|phone|call|mobile|facebook|fb|youtube|address|location|office|desk|যোগাযোগ|নম্বর|ইমেইল)/.test(q)) {
    return buildContactReply("You can reach GSTU Career Club directly through any of these official channels:", "contact");
  }

  // 16. Honest Fallback — never invent unsupported information
  return buildHonestUnavailableReply(q);
}
