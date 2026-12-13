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
      "Upcoming 13-month schedule opening with the Campus Job Fair (Dec 2026), Resume & LinkedIn Clinics (Jan 2027), and Inter-University Presentation Championship (Feb 2027).",
    details:
      "Approved by the Executive Committee and Advisory Council, the upcoming 2026–2027 club cycle schedules monthly employability clinics, business case championships, applied AI workshops, civil service mock exams, and research publication seminars.",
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
      "Guided mental wellbeing, emotional stress-reset toolkit (5-4-3-2-1 method), and personal focus seminar led by Asshash Health counselor.",
    details:
      "Facilitated by S. M. Shohidul Islam Hridoy (Asshash Health) under the Cultural, Mental Wellbeing & Creative Wing, equipping university students with calm exam-season practices and peer resilience.",
    actionLabel: "Explore Events Log",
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
      "Active parliamentary debate orientation covering motion analysis, constructive argument building, rebuttal structure, and scoring benchmarks.",
    details:
      "Conducted by the Debating & Public Speaking Wing to train new speakers ahead of inter-department and inter-university parliamentary tournaments.",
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
      "Collaborative IELTS and academic English training partnership unlocked for active GSTU Career Club learners.",
    details:
      "Launched jointly between GSTUCC Spoken English Wing and Fahad's Tutorial to strengthen student readiness for global graduate admissions, IELTS bands, and English workplace fluency.",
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
      "Interactive evening logical argumentation & analytical persuasion workshop under the Debating & Public Speaking Wing.",
    details:
      "Designed to strengthen structured rebuttal delivery, rapid case construction, and confident stage presence among newly inducted debaters.",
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
      "Multi-round team public speaking & slide storytelling competition empowering freshers with formal jury evaluation and certificates.",
    details:
      "Flagship competition pairing first-year student teams with senior presentation mentors across screening rounds and auditorium finale.",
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
      "Masterclass on career roadmapping, personal branding, and corporate expectations guided by Founder & CEO of Sourcingdoor.com / SeekingJobbd.com.",
    details:
      "Featured certified participation and practical guidance on transitioning academic strengths into industry competencies.",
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
      "Annual onboarding gala welcoming newly inducted club members into specialized wings while honoring departing committee seniors.",
    details:
      "Brought together faculty advisors, executive board leadership, wing directors, and fresh general members.",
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
      "Two-day foundational bootcamp covering basic presentation slide design, formatting workflows, and teamwork.",
    details:
      "Instructed by VP Saifur Rahman and Content Creation Secretary Jahidul Islam Shayem for newly inducted freshers.",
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
      "Graduate research advisory session with Hasan Ahmad covering UK university applications, funding paths, and teaching tracks.",
    details:
      "Guided final-year students and alumni planning funded Master's and doctoral research in the United Kingdom.",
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
      "Campaign (Aug 4–18), 1st Viva Round (Aug 28), and 2nd Viva Round (Sep 04) welcoming new general members into GSTUCC.",
    details:
      "Published general induction notice covering departmental selection and wing placement under the Supervision of the Executive Committee.",
    actionLabel: "Join Club Desk",
    actionHref: "/contact",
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
      "Freshers' orientation and adjustment session led by Founding Advisor Imran Hossain on campus adaptation and focus.",
    details:
      "Supported incoming cohorts with structured peer mentorship and academic transition strategies.",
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
      "Prior annual general member intake notice and campus talent onboarding drive for the 2024–2025 club term.",
    details:
      "Archived recruitment circular documented in the club's multi-year operational record.",
    actionLabel: "Browse Historical Archive",
    actionHref: "/events",
  },
];
