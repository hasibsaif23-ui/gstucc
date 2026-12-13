export type NoticeSection =
  | "All"
  | "GM Recruitment"
  | "Program & Seminar"
  | "Skill Wings"
  | "Competition"
  | "Official Circular"
  | "Other";

export type NoticeGroup = "pinned" | "newest" | "older";

export interface ClubNoticeItem {
  id: string;
  refNo: string;
  date: string;
  title: string;
  section: Exclude<NoticeSection, "All">;
  group: NoticeGroup;
  venue: string;
  summary: string;
  details: string;
  actionLabel: string;
  actionHref: string;
}

export const CLUB_NOTICES: ClubNoticeItem[] = [
  // PINNED NOTICES — Latest Upcoming & Priority Club Activities
  {
    id: "notice-roadmap-2026-27",
    refNo: "GSTUCC/CIR/2026-27",
    date: "Dec 2026 – Dec 2027",
    title: "Annual Campus Job Fair & Strategic Roadmap 2026–2027",
    section: "Official Circular",
    group: "pinned",
    venue: "Campus Quadrangle & All 6 Wings",
    summary:
      "Our 13-month club calendar opens with the Annual Campus Job Fair (Dec 2026), followed by Resume & LinkedIn Clinics (Jan 2027) and the Inter-University Presentation Championship (Feb 2027).",
    details:
      "Approved by the Executive Committee and Advisory Council, the 2026–2027 cycle brings monthly CV clinics, business case contests, applied AI workshops, BCS and banking mock exams, and departmental research seminars.",
    actionLabel: "View Strategic Roadmap",
    actionHref: "/initiatives",
  },
  {
    id: "notice-mindscape-2026",
    refNo: "GSTUCC/WB/2026-12",
    date: "Dec 11, 2026",
    title: "Mindscape: Explore the World Within Your Mind (w/ Asshash Health)",
    section: "Program & Seminar",
    group: "pinned",
    venue: "Google Meet (Virtual)",
    summary:
      "A practical mental wellbeing session sharing simple stress-reset habits (the 5-4-3-2-1 method) and focus techniques with an Asshash Health counselor.",
    details:
      "Led by S. M. Shohidul Islam Hridoy (Asshash Health) under our Cultural, Mental Wellbeing & Creative Wing, giving students grounded habits for exam stress and daily balance.",
    actionLabel: "See Event Details",
    actionHref: "/events",
  },
  {
    id: "notice-debate-workshop-2026",
    refNo: "GSTUCC/DEB/2026-12",
    date: "Dec 02, 2026",
    title: "Parliamentary Debate Workshop (সংসদীয় বিতর্কের বৃত্তান্ত)",
    section: "Skill Wings",
    group: "pinned",
    venue: "Debating & Public Speaking Wing",
    summary:
      "Hands-on parliamentary debate training covering motion breakdown, building clear arguments, structured rebuttals, and judge scoring.",
    details:
      "Hosted by the Debating & Public Speaking Wing to prepare new speakers for upcoming inter-department and inter-university parliamentary tournaments.",
    actionLabel: "See Wing Programs",
    actionHref: "/events",
  },

  // NEWEST NOTICES — Latest 4 Recent Club Programs & Collaborations
  {
    id: "notice-ft-ielts-2026",
    refNo: "GSTUCC/PART/2026-12",
    date: "Dec 01, 2026",
    title: "Fahad’s Tutorial x GSTUCC — FT IELTS Lab Partnership Live",
    section: "Skill Wings",
    group: "newest",
    venue: "Online / Spoken English Wing",
    summary:
      "Joint IELTS and academic English learning partnership now open to active GSTU Career Club members.",
    details:
      "Launched by our Spoken English Wing together with Fahad's Tutorial to help students prepare for IELTS, graduate admissions abroad, and confident workplace English.",
    actionLabel: "View Collaborations",
    actionHref: "/partnerships",
  },
  {
    id: "notice-debate-session-nov26",
    refNo: "GSTUCC/DEB/2026-11",
    date: "Nov 22, 2026",
    title: "বিতর্ক, একটি যৌক্তিক তত্ত্ব — Debating & Public Speaking Session",
    section: "Skill Wings",
    group: "newest",
    venue: "Google Meet (Virtual)",
    summary:
      "Evening online workshop on logical argumentation, quick case building, and clear speaking hosted by the Debating & Public Speaking Wing.",
    details:
      "Built for new debaters looking to sharpen rebuttal delivery, structure stronger arguments under time pressure, and speak with confidence.",
    actionLabel: "Browse Events Archive",
    actionHref: "/events",
  },
  {
    id: "notice-fpc-3-2026",
    refNo: "GSTUCC/COMP/2026-11",
    date: "Oct 18 – Nov 2026",
    title: "Freshers’ Presentation Competition 3.0 — BDT 10,000 Prize Pool",
    section: "Competition",
    group: "newest",
    venue: "Auditorium Hall",
    summary:
      "Multi-round team speaking and slide storytelling contest giving first-year students live jury feedback, certificates, and a BDT 10,000 prize pool.",
    details:
      "Pairs first-year student teams with senior club mentors from initial screening rounds all the way to the auditorium finale.",
    actionLabel: "View Flagship Event",
    actionHref: "/#previous-events",
  },
  {
    id: "notice-career-counselling-2026",
    refNo: "GSTUCC/CAR/2026-10",
    date: "Oct 03, 2026",
    title: "Career Counselling & Self Development w/ Sheikh Didarul Alam",
    section: "Program & Seminar",
    group: "newest",
    venue: "Academic Building Seminar Hall",
    summary:
      "Career planning, personal branding, and workplace readiness session with the Founder & CEO of Sourcingdoor.com / SeekingJobbd.com.",
    details:
      "Included participation certificates and practical advice on turning university coursework and projects into strengths recruiters look for.",
    actionLabel: "See Program Details",
    actionHref: "/events",
  },

  // OLDER NOTICES — Previous Verified Circulars, Recruitments & Milestones
  {
    id: "notice-reception-2026",
    refNo: "GSTUCC/GEN/2026-09",
    date: "Sep 15, 2026",
    title: "Grand Freshers’ Reception & Farewell Ceremony 2026",
    section: "Program & Seminar",
    group: "older",
    venue: "Club Seminar Hall",
    summary:
      "Annual welcome and farewell gathering inducting new club members into specialized wings while celebrating outgoing committee seniors.",
    details:
      "Brought together faculty advisors, the executive board, wing directors, and our newest general members on campus.",
    actionLabel: "Browse Previous Events",
    actionHref: "/#previous-events",
  },
  {
    id: "notice-skill-masterclass-2026",
    refNo: "GSTUCC/SKL/2026-09",
    date: "Sep 11 & 25, 2026",
    title: "Freshers’ Skill Development Masterclass (2-Day Series)",
    section: "Skill Wings",
    group: "older",
    venue: "Computer Lab & Training Hall",
    summary:
      "Two-day beginner bootcamp covering slide design basics, clean document formatting, and collaborative teamwork.",
    details:
      "Led by Vice-President Saifur Rahman and Content Creation Secretary Jahidul Islam Shayem for newly inducted freshers.",
    actionLabel: "View Past Training",
    actionHref: "/#previous-events",
  },
  {
    id: "notice-uk-academia-2026",
    refNo: "GSTUCC/HS/2026-09",
    date: "Sep 06, 2026",
    title: "The Road to Academia: Academic Career in the UK",
    section: "Program & Seminar",
    group: "older",
    venue: "Higher Studies Wing",
    summary:
      "Higher-study talk with Hasan Ahmad covering UK university applications, scholarship routes, and academic careers.",
    details:
      "Walked final-year students and graduates through practical steps for applying to funded Master's and PhD programs in the United Kingdom.",
    actionLabel: "Explore 2026 Program Log",
    actionHref: "/events",
  },
  {
    id: "notice-gm-recruitment-2026",
    refNo: "GSTUCC/GM-Rec25-26/16",
    date: "Aug 04 – Sep 04, 2026",
    title: "General Member (GM) Mass Recruitment & Viva Screening 2026",
    section: "GM Recruitment",
    group: "older",
    venue: "Club Secretariat & Viva Boards",
    summary:
      "Registration drive (Aug 4–18), 1st Viva Round (Aug 28), and 2nd Viva Round (Sep 04) welcoming new general members to GSTU Career Club.",
    details:
      "General member selection and wing placement conducted by the Executive Committee across all university departments.",
    actionLabel: "Join the Club",
    actionHref: "/join",
  },
  {
    id: "notice-adapting-wellbeing-2026",
    refNo: "GSTUCC/WB/2026-08",
    date: "Aug 17, 2026",
    title: "Adapting to the New Environment & Student Well-Being",
    section: "Program & Seminar",
    group: "older",
    venue: "Seminar Classroom",
    summary:
      "Freshers' orientation and campus life session with Founding Advisor Imran Hossain focused on settling in and staying balanced.",
    details:
      "Helped incoming students adjust to university academics with peer mentoring and practical time-management habits.",
    actionLabel: "See Program Record",
    actionHref: "/events",
  },
  {
    id: "notice-gm-recruitment-2024",
    refNo: "GSTUCC/GM-Rec/2024",
    date: "Nov 19, 2024",
    title: "General Member Recruitment 2024–2025 Intake Notice",
    section: "GM Recruitment",
    group: "older",
    venue: "Club Desk",
    summary:
      "Annual general member recruitment drive welcoming students from across departments for the 2024–2025 club term.",
    details:
      "Past recruitment announcement kept in the club's yearly notice archive.",
    actionLabel: "Browse Historical Archive",
    actionHref: "/events",
  },
];
