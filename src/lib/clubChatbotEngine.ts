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
import { FEATURED_EVENTS, PROGRAMS_2026_CALENDAR } from "@/data/events";
import { CLUB_NOTICES } from "@/data/notices";
import { ROADMAP_TIMELINE, STRATEGIC_PILLARS } from "@/data/roadmap";
import { CLUB_PARTNERS, COMPANY_PARTNERS, NOTABLE_SESSION_PARTNERS } from "@/data/partners";
import { CONSTITUTION_ARTICLES } from "@/data/governance";

export const JOIN_CLUB_GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScPCJRezxyo2ghYlzYzZGKeSL2TLlmULxtK6xZi0b-dgkhZDg/viewform";

export interface ChatbotActionLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ChatbotReply {
  text: string;
  links?: ChatbotActionLink[];
}

function buildContactFallback(reason?: string): ChatbotReply {
  const prefix =
    reason ??
    "I don't have that exact detail in the verified GSTU Career Club database yet. Please reach out directly to our official desk and our team will gladly help you:";

  return {
    text: `${prefix}\n\n• Gmail: ${CLUB_IDENTITY.contacts.primaryEmail}\n• University Email: ${CLUB_IDENTITY.contacts.universityEmail}\n• Phone: ${CLUB_IDENTITY.contacts.officialPhone} / ${CLUB_IDENTITY.contacts.pagePhone}\n• Facebook: ${CLUB_IDENTITY.contacts.facebookUrl} (${CLUB_IDENTITY.contacts.facebookFollowers})\n• Campus Address: ${CLUB_IDENTITY.contacts.location}`,
    links: [
      { label: "Collaborate / Contact Page", href: "/contact" },
      { label: "Join the Club Form", href: "/join" },
      { label: "Official Facebook Page", href: CLUB_IDENTITY.contacts.facebookUrl, external: true },
    ],
  };
}

export function answerClubQuestion(rawQuery: string): ChatbotReply {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return {
      text: "Hello! I am the GSTU Career Club Assistant. Ask me about joining the club, our Executive Committee 2025–26, six specialized wings, upcoming 2026–27 events, notices, collaborations, constitution, or official contact info.",
    };
  }

  // 1. Greetings
  if (/^(hi|hello|hey|salam|assalamu|aoa|good morning|good evening|hlw|kemon|help)\b/.test(q) && q.length < 32) {
    return {
      text: `Assalamu Alaikum & welcome to ${CLUB_IDENTITY.name} (${CLUB_IDENTITY.shortName}) — "${CLUB_IDENTITY.tagline}"!\n\nHow can I help you today? You can ask about:\n• Joining the club & Google Membership Form\n• Executive Committee 2025–26 (President, VPs, GS & Secretaries)\n• Previous & Upcoming 2026–27 Events / Job Fair\n• Six Specialized Wings & Schools\n• Corporate Collaborations & Official Contact Info`,
      links: [
        { label: "Join Our Club", href: "/join" },
        { label: "Upcoming Events", href: "/initiatives" },
      ],
    };
  }

  // 2. Direct lookup of any Executive Committee member, Advisor, Founder, or Past Leader by name
  const matchedEC = EXECUTIVE_COMMITTEE_2025_26.filter((m) => {
    const tokens = m.name.toLowerCase().split(/\s+/).filter((t) => t.length >= 4);
    return tokens.some((tok) => q.includes(tok));
  });
  if (matchedEC.length > 0 && matchedEC.length <= 4) {
    const lines = matchedEC.map(
      (m) =>
        `• ${m.name} — ${m.position}${m.department ? ` (${m.department}${m.batch ? `, ${m.batch}` : ""})` : ""}${m.note ? ` · ${m.note}` : ""}`
    );
    return {
      text: `Here is the verified Executive Committee 2025–26 record matching your query:\n\n${lines.join("\n")}`,
      links: [{ label: "View Full Committee Roster", href: "/committee" }],
    };
  }

  const matchedAdvisors = ADVISORY_COUNCIL.filter((a) => {
    const tokens = a.name.toLowerCase().split(/\s+/).filter((t) => t.length >= 4);
    return tokens.some((tok) => q.includes(tok));
  });
  if (matchedAdvisors.length > 0) {
    const lines = matchedAdvisors.map(
      (a) => `• ${a.name} — ${a.role}${a.note ? ` (${a.note})` : ""}`
    );
    return {
      text: `Verified GSTU Career Club Advisory Council record:\n\n${lines.join("\n")}`,
      links: [{ label: "Committee & Advisors", href: "/committee" }],
    };
  }

  // 3. Join / Membership / Form / Recruitment
  if (
    /(join|member|membership|apply|registration|form|recruit|gm |viva|ভর্তি|সদস্য|যোগ|কিভাবে জয়েন)/.test(q)
  ) {
    return {
      text: `Becoming a member of ${CLUB_IDENTITY.name} is open to students across all departments under Constitution Art. 3 (Equal Opportunity).\n\nHow to Join:\n1. Fill out our official online membership Google Form.\n2. Attend the General Member viva/orientation screening and choose from our 6 specialized wings.\n\nYou can also visit our dedicated Join Our Club page for club info and direct form access.`,
      links: [
        { label: "Open Join Our Club Page", href: "/join" },
        { label: "Google Membership Form", href: JOIN_CLUB_GOOGLE_FORM_URL, external: true },
      ],
    };
  }

  // 4. Specific Executive Roles (President, VP, GS, Committee, Advisors, Founders)
  if (/(president|vice|vp|general secretary|\bgs\b|executive|committee|board|leader|advisor|founder|committee)/.test(q)) {
    const board = EXECUTIVE_COMMITTEE_2025_26.filter((m) => m.tier === "executive-board");
    const boardLines = board.map(
      (m) => `• ${m.position}: ${m.name} (${m.department}, ${m.batch})`
    );
    if (/(advisor|adviser)/.test(q)) {
      return {
        text: `GSTU Career Club Advisory Council (${ADVISORY_COUNCIL.length} Advisors):\n\n${ADVISORY_COUNCIL.map((a) => `• ${a.name} — ${a.role}`).join("\n")}`,
        links: [{ label: "Committee & Advisory Council", href: "/committee" }],
      };
    }
    if (/(founder|founded by|past|previous president|former)/.test(q)) {
      return {
        text: `Founding Body (Est. ${CLUB_IDENTITY.foundedDate}):\n${FOUNDING_BODY.map((f) => `• ${f.name} — ${f.title}`).join("\n")}\n\nAlumni Executive Heritage (2021–2025):\n${PAST_LEADERS.map((p) => `• ${p.name} — ${p.role} (${p.term})`).join("\n")}`,
        links: [{ label: "View Full Heritage & Roster", href: "/committee" }],
      };
    }
    return {
      text: `Executive Committee 2025–26 Top Leadership Board (${EXECUTIVE_COMMITTEE_2025_26.length} total members):\n\n${boardLines.join("\n")}\n\nVisit the Committee page to browse all Secretaries, Wing Directors, and Executive Members with their official member cards.`,
      links: [{ label: "View Full 38-Member Committee", href: "/committee" }],
    };
  }

  // 5. Collaborate / Sponsorship / Partnerships
  if (/(collaborat|partner|sponsor|company|corporate|alliance|mou|tie up|ko-lab|কোলাব)/.test(q)) {
    const companies = COMPANY_PARTNERS.slice(0, 6).map((c) => c.name).join(", ");
    const clubs = CLUB_PARTNERS.slice(0, 5).map((c) => c.name).join(", ");
    return {
      text: `GSTU Career Club maintains 50+ corporate, training, and inter-university club collaborations!\n\n• Featured Corporate & Training Allies: ${companies}, plus ${NOTABLE_SESSION_PARTNERS.slice(0, 4).join(", ")}.\n• University & Campus Club Allies: ${clubs}.\n\nWant to host a workshop, campus recruitment drive, or joint competition? Visit our Collaborate with GSTUCC page to message us directly via Gmail.`,
      links: [
        { label: "Collaborate with GSTUCC", href: "/contact" },
        { label: "View All Partnerships", href: "/partnerships" },
      ],
    };
  }

  // 6. Six Specialized Wings & Schools
  if (/(wing|school|entrepreneurship|spoken english|ielts|research|publication|debate|public speaking|cultural|wellbeing|mental|foreign affairs)/.test(q)) {
    const matchedWing = CLUB_WINGS.find(
      (w) =>
        q.includes(w.name.toLowerCase().split(" ")[2] || "___") ||
        (q.includes("entrepreneur") && w.code === "W.01") ||
        ((q.includes("spoken") || q.includes("english") || q.includes("ielts")) && w.code === "W.02") ||
        ((q.includes("research") || q.includes("publish")) && w.code === "W.03") ||
        ((q.includes("debate") || q.includes("speaking")) && w.code === "W.04") ||
        ((q.includes("cultural") || q.includes("wellbeing") || q.includes("mental")) && w.code === "W.05") ||
        ((q.includes("foreign") || q.includes("corporate")) && w.code === "W.06")
    );
    if (matchedWing) {
      return {
        text: `${matchedWing.code} — ${matchedWing.name} (${matchedWing.status}):\n${matchedWing.focus}\n\nKey Programs:\n${matchedWing.highlights.map((h) => `• ${h}`).join("\n")}`,
        links: [{ label: "Explore All 6 Wings", href: "/#wings" }],
      };
    }
    return {
      text: `GSTU Career Club builds leaders through Six Specialized Constitutional Wings (Art. 4.04 & Schools):\n\n${CLUB_WINGS.map((w) => `• ${w.code} ${w.name}: ${w.focus}`).join("\n")}`,
      links: [{ label: "Explore Six Wings", href: "/#wings" }],
    };
  }

  // 7. Upcoming Events / Strategic Roadmap 2026–2027
  if (/(upcoming|roadmap|future|plan|2027|next event|job fair|hackathon|bcs|initiative)/.test(q)) {
    const nextFour = ROADMAP_TIMELINE.slice(0, 5)
      .map((r) => `• ${r.date}: ${r.title} (${r.format})`)
      .join("\n");
    return {
      text: `Upcoming GSTU Career Club 13-Month Strategic Roadmap (Dec 2026 – Dec 2027 · ${STRATEGIC_PILLARS.length} Pillars):\n\n${nextFour}\n\nSee all 13 upcoming monthly milestones on our Upcoming Events / Roadmap page.`,
      links: [{ label: "Inspect 13-Month Roadmap", href: "/initiatives" }],
    };
  }

  // 8. Notices & Announcements
  if (/(notice|circular|announcement|pinned|update|news)/.test(q)) {
    const pinned = CLUB_NOTICES.filter((n) => n.group === "pinned")
      .map((n) => `• [${n.date}] ${n.title} (${n.venue})`)
      .join("\n");
    return {
      text: `Latest Pinned Notices on our Official Notice Board:\n\n${pinned}\n\nYou can search all Pinned, Latest, and Oldest circulars directly on the Notice Board.`,
      links: [{ label: "Open Notice Board", href: "/#notices" }],
    };
  }

  // 9. Events, Workshops, Seminars, Competitions
  if (/(event|program|workshop|seminar|competition|fpc|mindscape|blockchain|fair|session|cv|ai literacy|counselling)/.test(q)) {
    const specificMatches = FEATURED_EVENTS.filter((e) => {
      const words = q.split(/\s+/).filter((w) => w.length >= 4 && !["event", "events", "program", "programs", "about", "tell", "what"].includes(w));
      return words.some(
        (w) => e.title.toLowerCase().includes(w) || e.summary.toLowerCase().includes(w)
      );
    }).slice(0, 3);

    if (specificMatches.length > 0) {
      return {
        text: `Matching verified GSTU Career Club events:\n\n${specificMatches
          .map((e) => `• ${e.title} (${e.date} · ${e.venue})\n  ${e.summary}`)
          .join("\n\n")}`,
        links: [{ label: "Explore All Events", href: "/events" }],
      };
    }

    const latestFour = FEATURED_EVENTS.slice(0, 4)
      .map((e) => `• ${e.title} (${e.date})`)
      .join("\n");
    return {
      text: `GSTU Career Club has delivered 500+ total programs (including ${PROGRAMS_2026_CALENDAR.length} documented 2026 events!). Recent flagship events include:\n\n${latestFour}`,
      links: [
        { label: "Browse All Events & Archive", href: "/events" },
        { label: "Upcoming 2026–27 Roadmap", href: "/initiatives" },
      ],
    };
  }

  // 10. Stats / Impact Numbers
  if (/(stat|how many|member count|alumni|impact|number|5000|3000|500)/.test(q)) {
    return {
      text: `Verified GSTU Career Club Impact Footprint (Since ${CLUB_IDENTITY.foundedDate}):\n\n${MANDATORY_STATS.map((s) => `• ${s.value} ${s.label} — ${s.caption}`).join("\n")}`,
      links: [{ label: "About GSTU Career Club", href: "/about" }],
    };
  }

  // 11. Constitution / Rules / Principles / Mission / Vision
  if (/(constitution|rule|policy|article|principle|mission|vision|tagline|motto)/.test(q)) {
    return {
      text: `${CLUB_IDENTITY.name} (${CLUB_IDENTITY.shortName}) operates under its formal Constitution (${CONSTITUTION_ARTICLES.length} Core Articles) as a non-profit, non-political student organization.\n\n• Tagline: "${CLUB_IDENTITY.tagline}"\n• Eight Principles: ${CLUB_PRINCIPLES.join(", ")}\n• Core Mission Highlights: ${CLUB_MISSION_POINTS.slice(0, 3).join(" ")}`,
      links: [{ label: "Read Club Constitution", href: "/constitution" }],
    };
  }

  // 12. About Club / History / About GSTU
  if (/(about|history|when founded|established|origin|story|gstu|university|gopalganj)/.test(q)) {
    if (/(gstu|university|gopalganj|campus|acre|faculty|department)/.test(q) && !q.includes("career club")) {
      return {
        text: `${ABOUT_GSTU_INFO.title} (Est. ${ABOUT_GSTU_INFO.established}, ${ABOUT_GSTU_INFO.campusArea}, ${ABOUT_GSTU_INFO.location}):\n\n${ABOUT_GSTU_INFO.paragraphs[0]}\n${ABOUT_GSTU_INFO.paragraphs[1]}`,
        links: [{ label: "About Club & About GSTU", href: "/about" }],
      };
    }
    return {
      text: `${CLUB_IDENTITY.aboutText}\n\nFounded: ${CLUB_IDENTITY.foundedDate} (${CLUB_HISTORY_MILESTONES[0].title})\nCommunity: 5,000+ Members · 3,000+ Alumni · 500+ Programs · 50+ Collaborations.`,
      links: [{ label: "Explore Full Club Story", href: "/about" }],
    };
  }

  // 13. Direct Contact Details
  if (/(contact|email|gmail|phone|call|mobile|facebook|youtube|address|location|office|desk)/.test(q)) {
    return buildContactFallback("Here are the verified official contact channels for GSTU Career Club:");
  }

  // 14. Strict Fallback — Info not in database -> share official contacts
  return buildContactFallback();
}
