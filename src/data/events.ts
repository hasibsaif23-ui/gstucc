import type { HeroGroupPhoto } from "@/components/HeroPhotoShowcase";

export type EventCategory =
  | "All"
  | "Competitions"
  | "Workshops & Skills"
  | "Career & Corporate"
  | "Higher Studies"
  | "Wellbeing & Campus";

export interface FeaturedEvent {
  id: string;
  title: string;
  date: string;
  venue: string;
  category: Exclude<EventCategory, "All">;
  speakerOrPartner: string;
  image: string;
  summary: string;
  source: string;
}

export interface ProgramRecord2026 {
  sl: string;
  title: string;
  pillar: string;
  facilitator: string;
  timeline: string;
  category: Exclude<EventCategory, "All">;
}

export interface GalleryItem {
  id: string;
  title: string;
  date: string;
  category: string;
  caption: string;
  url: string;
  span?: string;
}

export interface HistoricalEventItem {
  date: string;
  title: string;
  location: string;
}

// Curated chronological group-photo sequence (2017–2026) — zero duplicates
export const HERO_GROUP_PHOTOS: HeroGroupPhoto[] = [
  {
    id: "hero-2017-founding",
    year: "2017",
    date: "Apr 21, 2017",
    title: "Founding Campus Team Group Gathering",
    subtitle: "Inaugural GSTUCC organizers & early mentors celebrating club launch",
    category: "Founding Era",
    image: "/images/hero_highlights/fb_2017_founding_team.webp",
  },
  {
    id: "hero-2017-planning",
    year: "2017",
    date: "Aug 16, 2017",
    title: "Early Club Planning & Lab Session",
    subtitle: "Core founders planning initial campus workshops and member drives",
    category: "Founding Era",
    image: "/images/hero_highlights/fb_2017_planning_lab.webp",
  },
  {
    id: "hero-2021-advisor",
    year: "2021",
    date: "Dec 2021",
    title: "Strategic Meeting with Founding Advisor",
    subtitle: "Executive planning session alongside Founding Advisor Imran Hossain",
    category: "Governance",
    image: "/images/hero_highlights/fb_2021_advisor_meeting.webp",
  },
  {
    id: "hero-2022-grooming",
    year: "2022",
    date: "Nov 19, 2022",
    title: "Professional Grooming & Presentation Skills",
    subtitle: "Career development seminar cohort with Jalal Uddin & Hasan Ahmad",
    category: "Career & Corporate",
    image: "/images/hero_highlights/fb_2022_professional_grooming.webp",
  },
  {
    id: "hero-2023-pgp",
    year: "2023",
    date: "Jun 07, 2023",
    title: "Professional Growth Program 1.0",
    subtitle: "Full classroom workshop cohort inside Room 307 seminar room",
    category: "Workshops & Skills",
    image: "/images/hero_highlights/fb_2023_pgp_1_0.webp",
  },
  {
    id: "hero-2023-edufair",
    year: "2023",
    date: "Jun 20, 2023",
    title: "Multi Destination Education Fair 2023",
    subtitle: "Higher-study seminar group portrait with Unimust International mentors",
    category: "Higher Studies",
    image: "/images/hero_highlights/fb_2023_edu_fair_group.webp",
  },
  {
    id: "hero-2024-cacma",
    year: "2024",
    date: "May 11, 2024",
    title: "Workshop on CA & CMA Professional Degrees",
    subtitle: "Packed seminar exploring Chartered Accountancy & Management Accounting tracks",
    category: "Career & Corporate",
    image: "/images/hero_highlights/fb_2024_ca_cma_workshop.webp",
  },
  {
    id: "hero-2025-blockchain",
    year: "2025",
    date: "Jul 2025",
    title: "Deep Dive into Blockchain — Certificate Ceremony",
    subtitle: "Graduating workshop participants celebrating completion credentials",
    category: "Workshops & Skills",
    image: "/images/hero_highlights/fb_2025_blockchain_cert.webp",
  },
  {
    id: "hero-2025-committee",
    year: "2025",
    date: "Dec 2025",
    title: "GSTUCC Organizing Committee Coordination Team",
    subtitle: "Executive committee leads driving campus-wide outreach programs",
    category: "Community",
    image: "/images/hero_highlights/fb_2025_outreach_team.webp",
  },
  {
    id: "hero-2026-spoken-lab",
    year: "2026",
    date: "Jun 2026",
    title: "Spoken English Offline Practice Lab",
    subtitle: "Peer-led outdoor formal speaking and confidence workshop",
    category: "Workshops & Skills",
    image: "/images/events/poster_ielts_spoken_english.webp",
  },
  {
    id: "hero-2026-skill-dev",
    year: "2026",
    date: "Sep 2026",
    title: "Freshers’ Skill Development Masterclass",
    subtitle: "Newly inducted general members holding completion certificates",
    category: "Workshops & Skills",
    image: "/images/events/event_freshers_skill_dev.webp",
  },
  {
    id: "hero-2026-reception",
    year: "2026",
    date: "Sep 15, 2026",
    title: "Grand Freshers’ Reception & Community Gala",
    subtitle: "Advisors, committee members, and freshers united under Join & Grow With Us",
    category: "Community",
    image: "/images/events/club_banner_group.webp",
  },
  {
    id: "hero-2026-entrepreneurship",
    year: "2026",
    date: "2026",
    title: "First-Ever Entrepreneurship Fair 2026",
    subtitle: "Faculty advisors and student entrepreneurs unveiling campus startups",
    category: "Entrepreneurship",
    image: "/images/events/event_entrepreneurship_fair_2026.webp",
  },
  {
    id: "hero-2026-fpc",
    year: "2026",
    date: "Nov 2026",
    title: "Freshers’ Presentation Competition 2.0 & 3.0",
    subtitle: "Jury panel, finalists, and organizers celebrating podium winners",
    category: "Competitions",
    image: "/images/events/event_fpc_2026.webp",
  },
  {
    id: "hero-2026-industry-academia",
    year: "2026",
    date: "2026",
    title: "Industry-Academia Collaboration Conference 2026",
    subtitle: "Corporate HR leaders, faculty mentors, and student executives together",
    category: "Career & Corporate",
    image: "/images/events/event_industry_academia_2026.webp",
  },
];

// All Hero Group-Photo Events appear first so Previous Events always mirrors Hero Highlights
export const FEATURED_EVENTS: FeaturedEvent[] = [
  {
    id: "fpc-3",
    title: "Freshers’ Presentation Competition 3.0",
    date: "Oct – Nov 2026",
    venue: "Auditorium Hall",
    category: "Competitions",
    speakerOrPartner: "Organizing Committee & Jury Panel",
    image: "/images/events/event_fpc_2026.webp",
    summary:
      "Multi-round team public speaking & slide storytelling competition empowering freshers with BDT 10,000 total prize pool and certified evaluation.",
    source: "Facebook & Funding Proposal",
  },
  {
    id: "entrepreneurship-fair-2026",
    title: "GSTUCC First-Ever Entrepreneurship Fair 2026",
    date: "2026",
    venue: "Campus Quadrangle",
    category: "Career & Corporate",
    speakerOrPartner: "Faculty Advisors & Student Ventures",
    image: "/images/events/event_entrepreneurship_fair_2026.webp",
    summary:
      "Bringing together aspiring student founders, innovation booths, creativity, and entrepreneurial venture showcases.",
    source: "All Info PDF (p. 12)",
  },
  {
    id: "industry-academia-2026",
    title: "Industry-Academia Collaboration Conference 2026",
    date: "2026",
    venue: "Conference Grounds",
    category: "Career & Corporate",
    speakerOrPartner: "Corporate Executives & Academic Mentors",
    image: "/images/events/event_industry_academia_2026.webp",
    summary:
      "Bridging student skills and corporate talent pipelines to unlock direct internships and graduate career opportunities.",
    source: "All Info PDF (p. 12)",
  },
  {
    id: "freshers-reception-2026",
    title: "Grand Freshers’ Reception & Community Gala 2026",
    date: "September 15, 2026",
    venue: "Club Seminar Hall",
    category: "Wellbeing & Campus",
    speakerOrPartner: "Advisory Council & Club Leadership",
    image: "/images/events/club_banner_group.webp",
    summary:
      "Annual networking gala welcoming newly inducted club members into GSTUCC wings while celebrating departing leaders.",
    source: "Funding Proposal (SL 26) & All Info PDF (p. 3)",
  },
  {
    id: "freshers-skill-dev-2026",
    title: "Freshers’ Skill Development Masterclass",
    date: "September 2026",
    venue: "Career Club Training Hall",
    category: "Workshops & Skills",
    speakerOrPartner: "Career Club Resource Team & Facilitators",
    image: "/images/events/event_freshers_skill_dev.webp",
    summary:
      "Intensive two-day foundational workshop equipping newly inducted freshers with teamwork, corporate etiquette, and verified completion certificates.",
    source: "Funding Proposal (SL 25 & 27) & All Info PDF",
  },
  {
    id: "spoken-english-lab-2026",
    title: "Spoken English Offline Practice Lab",
    date: "June 2026",
    venue: "Campus Lawn Practice Circle",
    category: "Workshops & Skills",
    speakerOrPartner: "GSTUCC Spoken English Wing",
    image: "/images/events/poster_ielts_spoken_english.webp",
    summary:
      "Peer-led outdoor speaking circle building confident conversational English, articulation, and impromptu speech poise.",
    source: "All Info PDF & Official Facebook Page",
  },
  {
    id: "committee-outreach-2025",
    title: "GSTUCC Organizing Committee Coordination Team",
    date: "December 2025",
    venue: "Campus Executive Hall",
    category: "Wellbeing & Campus",
    speakerOrPartner: "GSTUCC Organizing & Operations Wing",
    image: "/images/hero_highlights/fb_2025_outreach_team.webp",
    summary:
      "Executive coordinators planning inter-wing outreach, corporate collaboration drives, and student career readiness operations.",
    source: "Official Facebook Page (Dec 2025)",
  },
  {
    id: "blockchain-cert-2025",
    title: "Deep Dive into Blockchain — Certificate Ceremony",
    date: "July 2025",
    venue: "Campus Seminar Room",
    category: "Workshops & Skills",
    speakerOrPartner: "GSTUCC Tech & Skill Development Wing",
    image: "/images/hero_highlights/fb_2025_blockchain_cert.webp",
    summary:
      "Emerging-technology workshop cohort completing distributed ledger fundamentals and receiving formal achievement certificates.",
    source: "Official Facebook Page (Jul 2025)",
  },
  {
    id: "ca-cma-workshop-2024",
    title: "Workshop on CA & CMA Professional Degrees",
    date: "May 11, 2024",
    venue: "Academic Seminar Room",
    category: "Career & Corporate",
    speakerOrPartner: "Chartered & Cost Management Mentors",
    image: "/images/hero_highlights/fb_2024_ca_cma_workshop.webp",
    summary:
      "Comprehensive guidance session unpacking ICAB/ICMAB exam tracks, articleship planning, and corporate finance career growth.",
    source: "Official Facebook Page (May 2024)",
  },
  {
    id: "multi-dest-edu-fair-2023",
    title: "Multi Destination Education Fair 2023",
    date: "June 20, 2023",
    venue: "Campus Auditorium & Grounds",
    category: "Higher Studies",
    speakerOrPartner: "Unimust International Ltd.",
    image: "/images/hero_highlights/fb_2023_edu_fair_group.webp",
    summary:
      "Large-scale international higher-study counseling fair advising students on global university applications, SOPs, and scholarships.",
    source: "Official Facebook Page (Jun 2023)",
  },
  {
    id: "pgp-1-0-2023",
    title: "Professional Growth Program 1.0",
    date: "June 7, 2023",
    venue: "Room 307, Academic Building",
    category: "Workshops & Skills",
    speakerOrPartner: "GSTUCC Career Training Facilitators",
    image: "/images/hero_highlights/fb_2023_pgp_1_0.webp",
    summary:
      "Structured multi-session workshop strengthening CV fundamentals, interview presence, and workplace adaptability for active club members.",
    source: "Official Facebook Page (Jun 2023)",
  },
  {
    id: "professional-grooming-2022",
    title: "Career Session on Professional Grooming & Presentation Skills",
    date: "November 19, 2022",
    venue: "Central Seminar Gallery",
    category: "Career & Corporate",
    speakerOrPartner: "Jalal Uddin & Hasan Ahmad",
    image: "/images/hero_highlights/fb_2022_professional_grooming.webp",
    summary:
      "Interactive seminar focused on corporate etiquette, executive presence, and impactful slide delivery guided by invited industry professionals.",
    source: "Official Facebook Page (Nov 2022)",
  },
  {
    id: "advisor-strategic-2021",
    title: "Strategic Planning Meeting with Founding Advisor",
    date: "December 2021",
    venue: "Advisory Consultation Room",
    category: "Wellbeing & Campus",
    speakerOrPartner: "Imran Hossain (Founding Advisor) & Core Committee",
    image: "/images/hero_highlights/fb_2021_advisor_meeting.webp",
    summary:
      "Executive leadership consultation aligning post-pandemic campus reactivation, recruitment standards, and mentorship strategy.",
    source: "Official Facebook Page (Dec 2021)",
  },
  {
    id: "early-planning-lab-2017",
    title: "Early Club Planning & Lab Session",
    date: "August 16, 2017",
    venue: "Campus Computer Lab",
    category: "Workshops & Skills",
    speakerOrPartner: "Founding Executive Team",
    image: "/images/hero_highlights/fb_2017_planning_lab.webp",
    summary:
      "Pioneering working session organizing early campus workshops, student outreach workflows, and foundational club operations.",
    source: "Official Facebook Page (Aug 2017)",
  },
  {
    id: "founding-gathering-2017",
    title: "Founding Campus Team Group Gathering",
    date: "April 21, 2017",
    venue: "Inaugural Campus Hall",
    category: "Wellbeing & Campus",
    speakerOrPartner: "Founding Core Committee & Mentors",
    image: "/images/hero_highlights/fb_2017_founding_team.webp",
    summary:
      "Historic milestone gathering marking the formal establishment era of GSTU Career Club and its founding student community.",
    source: "Official Facebook Page (Apr 2017)",
  },
  {
    id: "mindscape-2026",
    title: "Mindscape: Explore the World Within Your Mind",
    date: "December 11, 2026",
    venue: "Google Meet (Virtual)",
    category: "Wellbeing & Campus",
    speakerOrPartner: "S. M. Shohidul Islam Hridoy, Asshash Health",
    image: "/images/events/event_student_wellbeing.webp",
    summary:
      "Guided mental wellbeing, emotional stress reset toolkit (5-4-3-2-1 method), and personal development session led by Asshash Health counselor.",
    source: "Official Facebook Page (Dec 2026)",
  },
  {
    id: "world-study-fair-2025",
    title: "World Study Opportunities Fair 2025",
    date: "July 14, 2025",
    venue: "Room 305, Seminar Room",
    category: "Higher Studies",
    speakerOrPartner: "Global Consultancy Education",
    image: "/images/events/poster_world_study_fair_2025.webp",
    summary:
      "International scholarship clinics, global admission pathways, and direct 1-on-1 counseling for graduate applicants.",
    source: "All Info PDF (p. 11)",
  },
  {
    id: "hr-unlocked-2025",
    title: "HR Unlocked: The Future of Human Resources",
    date: "June 1–2, 2025",
    venue: "Career Seminar Hall",
    category: "Career & Corporate",
    speakerOrPartner: "Mohammad Ashraful Islam, Manager Strategic HR, Urmi Group",
    image: "/images/events/poster_hr_unlocked.webp",
    summary:
      "Deep dive into corporate HR strategy, competency hiring frameworks, and workplace transformation.",
    source: "All Info PDF (p. 11)",
  },
  {
    id: "ai-literacy-101",
    title: "AI Literacy 101: Navigating 30+ AI Tools",
    date: "2025 & Oct 2026",
    venue: "GSTUCC Tech Lab",
    category: "Workshops & Skills",
    speakerOrPartner: "GSTUCC Tech & Research Wing",
    image: "/images/events/poster_ai_literacy_101.webp",
    summary:
      "Practical training covering 30+ productivity, research, and modern AI tools for workplace automation and academic efficiency.",
    source: "All Info PDF (p. 11) & Funding Proposal (SL 30)",
  },
  {
    id: "write-to-publish",
    title: "Write to Publish: A Researcher’s Journey",
    date: "2025",
    venue: "Research Wing Seminar",
    category: "Higher Studies",
    speakerOrPartner: "Tahsin Anjum, PhD Candidate, Swinburne University",
    image: "/images/events/poster_write_to_publish.webp",
    summary:
      "Guiding aspiring student researchers through literature reviews, manuscript structure, and international academic publication.",
    source: "All Info PDF (p. 11)",
  },
  {
    id: "reformer-1",
    title: "Reformer 1.0: Intra-University Business Case Competition",
    date: "August 2021",
    venue: "GSTUCC Flagship Arena",
    category: "Competitions",
    speakerOrPartner: "GSTU Career Club & Club Partners",
    image: "/images/events/comp_reformer_business_case.webp",
    summary:
      "Pioneering business case competition challenging multidisciplinary student teams to solve real industry problems.",
    source: "All Info PDF (p. 6) & Facebook",
  },
  {
    id: "lets-code-career",
    title: "Let’s Code Your Career Through Programming",
    date: "February 12, 2024",
    venue: "Career Tech Session",
    category: "Workshops & Skills",
    speakerOrPartner: "Abdur Rakib (COO, Programming Hero) & Shariar Hossain (Phitron)",
    image: "/images/events/poster_lets_code_career.webp",
    summary:
      "Technical onboarding session empowering students to begin structured software development and tech careers.",
    source: "All Info PDF (p. 9)",
  },
  {
    id: "fresher-cv-2025",
    title: "Fresher CV Writing Competition 2025 & SEBPO Clinic",
    date: "2025",
    venue: "Skill Development Arena",
    category: "Competitions",
    speakerOrPartner: "Tamanna Akter, HR Professional, SEBPO Bangladesh",
    image: "/images/events/comp_fresher_cv_2025.webp",
    summary:
      "First-year exclusive competition paired with HR trainer feedback, prizes, and ATS-friendly resume clinics.",
    source: "All Info PDF (p. 6 & p. 11)",
  },
];

// Self-hosted captioned club gallery items exclusively from updated PDF
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "GSTU Career Club — Members & Leadership Assembly",
    date: "2026 Gathering",
    category: "Community",
    caption: "Club executives, advisors, and members united under 'Join and Grow with Us'.",
    url: "/images/events/club_banner_group.webp",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: "gal-2",
    title: "Entrepreneurship Fair 2026",
    date: "2026 Flagship",
    category: "Entrepreneurship",
    caption: "Advisors, mentors, and Executive Committee celebrating student entrepreneurs.",
    url: "/images/events/event_entrepreneurship_fair_2026.webp",
    span: "md:col-span-2",
  },
  {
    id: "gal-3",
    title: "Freshers’ Presentation Competition 2.0 & 3.0",
    date: "May & Nov 2026",
    category: "Competitions",
    caption: "Adjudication panel, finalists, and club members celebrating podium storytelling excellence.",
    url: "/images/events/event_fpc_2026.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-4",
    title: "Industry-Academia Collaboration Conference 2026",
    date: "2026 Summit",
    category: "Corporate",
    caption: "Connecting student talent with national corporate recruiters and industry mentors.",
    url: "/images/events/event_industry_academia_2026.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-5",
    title: "Freshers’ Skill Development Masterclass",
    date: "September 2026",
    category: "Workshops",
    caption: "Certified participants holding completion credentials after intensive soft-skill workshops.",
    url: "/images/events/event_freshers_skill_dev.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-6",
    title: "Student Wellbeing & Transition Session",
    date: "August 2026",
    category: "Wellbeing",
    caption: "Packed classroom dialogue on mental resilience, adaptability, and confidence.",
    url: "/images/events/event_student_wellbeing.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-7",
    title: "Career Counselling & Self Development",
    date: "October 2026",
    category: "Mentorship",
    caption: "Auditorium career strategy masterclass guided by industry leadership.",
    url: "/images/events/event_career_counselling.webp",
    span: "md:col-span-2",
  },
  {
    id: "gal-8",
    title: "Spoken English Offline Practice Lab",
    date: "Spoken English Wing",
    category: "Communication",
    caption: "Peer-led outdoor formal speaking & presentation confidence drill.",
    url: "/images/events/poster_ielts_spoken_english.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-9",
    title: "Deep Dive into Blockchain & Tech Certification",
    date: "July 2025",
    category: "Tech & Skills",
    caption: "Graduating workshop participants celebrating emerging tech credentials.",
    url: "/images/hero_highlights/fb_2025_blockchain_cert.webp",
    span: "md:col-span-1",
  },
];

// Complete 31 Official 2026 Programs extracted from Funding_Proposal.pdf
export const PROGRAMS_2026_CALENDAR: ProgramRecord2026[] = [
  { sl: "01", title: "Mastering Microsoft Excel Workshop", pillar: "Skill Development / Tech", facilitator: "Industry Practitioner / Facilitator", timeline: "08 May 2026", category: "Workshops & Skills" },
  { sl: "02", title: "Freshers’ Presentation Competition 2.0", pillar: "Flagship Public Speaking", facilitator: "Organizing Committee & Adjudication Panel", timeline: "18 May 2026", category: "Competitions" },
  { sl: "03", title: "Eid Poster Design Challenge", pillar: "Creative Arts & Branding", facilitator: "Creative Evaluation Panel", timeline: "23–27 May 2026", category: "Competitions" },
  { sl: "04", title: "The CA Blueprint: Masterclass with Club’s 1st CA", pillar: "Professional & Accounting", facilitator: "Mohammad Azmain Hossain, ACA", timeline: "26 May 2026", category: "Career & Corporate" },
  { sl: "05", title: "Eid Special Online Quiz Competition", pillar: "Interactive Contest", facilitator: "Quiz Master & Core Team", timeline: "31 May 2026", category: "Competitions" },
  { sl: "06", title: "Online Seminar on Digital Marketing & Trends", pillar: "Industry & Career Seminar", facilitator: "Digital Growth & Media Expert", timeline: "03 June 2026", category: "Workshops & Skills" },
  { sl: "07", title: "The CA Blueprint: Advanced 2nd Session", pillar: "Accounting & Finance", facilitator: "Md. Azmain Hossain, ACMA, S.F. Ahmed & Co.", timeline: "04 June 2026", category: "Career & Corporate" },
  { sl: "08", title: "Strategic Club Partnership with DUEDC", pillar: "Strategic Collaboration", facilitator: "Dhaka University Entrepreneurship Dev. Club", timeline: "May–June 2026", category: "Career & Corporate" },
  { sl: "09", title: "Institutional Collaboration with English Nexus", pillar: "Strategic Collaboration", facilitator: "English Nexus Language Hub", timeline: "June 2026", category: "Workshops & Skills" },
  { sl: "10", title: "Spoken English Session (Bootcamp Part 1)", pillar: "Language & Communication", facilitator: "English Language Specialist", timeline: "06 June 2026", category: "Workshops & Skills" },
  { sl: "11", title: "Future Founder Challenge", pillar: "Startup & Ideation Contest", facilitator: "Startup Mentors & Jury", timeline: "19–25 June 2026", category: "Competitions" },
  { sl: "12", title: "Spoken English Session (Bootcamp Part 2)", pillar: "Communication Enhancement", facilitator: "Language Training Team", timeline: "21 June 2026", category: "Workshops & Skills" },
  { sl: "13", title: "The Global Academic Journey: PhD Scholar Insights", pillar: "International Higher Studies", facilitator: "Md. Touki Tahamid Tusar, Syracuse University, USA", timeline: "25 June 2026", category: "Higher Studies" },
  { sl: "14", title: "Live Career & Leadership Podcast (Virtual)", pillar: "Digital Broadcast", facilitator: "Eminent Guest Speaker & Club Moderator", timeline: "09 July 2026", category: "Career & Corporate" },
  { sl: "15", title: "General Meeting (All Members & Committee)", pillar: "Club Governance", facilitator: "Executive Committee & Advisory Board", timeline: "10 July 2026", category: "Wellbeing & Campus" },
  { sl: "16", title: "The LinkedIn Blueprint: Branding & Networking", pillar: "Skill & Professional Dev", facilitator: "Fardin Hossain, CBO, Vacancy Hunting", timeline: "July 2026", category: "Workshops & Skills" },
  { sl: "17", title: "Executive Member Recruitment Drive 2026", pillar: "Leadership Intake", facilitator: "Executive Board & Screening Committee", timeline: "22 Jul – 02 Aug 2026", category: "Wellbeing & Campus" },
  { sl: "18", title: "General Member (GM) Mass Recruitment Campaign", pillar: "Member Acquisition", facilitator: "Recruitment & Operations Wing", timeline: "04–18 Aug 2026", category: "Wellbeing & Campus" },
  { sl: "19", title: "General Meeting & Policy Briefing", pillar: "Club Governance", facilitator: "Executive Committee", timeline: "14 August 2026", category: "Wellbeing & Campus" },
  { sl: "20", title: "Adapting to the New Environment & Well-Being", pillar: "Mentorship & Networking", facilitator: "Imran Hossain, Associate Professor & Advisor, GSTU Career Club", timeline: "17 August 2026", category: "Wellbeing & Campus" },
  { sl: "21", title: "Communication Development Programme 3.0", pillar: "Mentorship & Soft Skills", facilitator: "Shabnam Azim, Associate Professor, Dept. of Mass Comm, DU", timeline: "21 August 2026", category: "Workshops & Skills" },
  { sl: "22", title: "General Member Recruitment: 1st Viva Round", pillar: "Talent Assessment", facilitator: "Viva Adjudication Boards", timeline: "28 August 2026", category: "Wellbeing & Campus" },
  { sl: "23", title: "General Member Recruitment: 2nd Viva Round", pillar: "Talent Assessment", facilitator: "Final Screening Panel", timeline: "04 September 2026", category: "Wellbeing & Campus" },
  { sl: "24", title: "The Road to Academia: Academic Career in the UK", pillar: "Higher Studies & Research", facilitator: "Hasan Ahmad, Academic Researcher & UK Career Consultant", timeline: "06 September 2026", category: "Higher Studies" },
  { sl: "25", title: "Freshers’ Skill Development Masterclass (Day 1)", pillar: "Employability Skills", facilitator: "Career Club Resource Team", timeline: "11 Sept 2026", category: "Workshops & Skills" },
  { sl: "26", title: "Grand Freshers’ Reception & Farewell Ceremony", pillar: "Networking Gala", facilitator: "Faculty Advisors & Club Leaders", timeline: "15 Sept 2026", category: "Wellbeing & Campus" },
  { sl: "27", title: "Freshers’ Skill Development Masterclass (Day 2)", pillar: "Employability Skills", facilitator: "Corporate Grooming Facilitator", timeline: "25 Sept 2026", category: "Workshops & Skills" },
  { sl: "28", title: "Career Counselling & Self Development", pillar: "Career Mentorship", facilitator: "Sheikh Didarul Alam, Founder & CEO, SeekingJobbd.com", timeline: "03 October 2026", category: "Career & Corporate" },
  { sl: "29", title: "Professional CV Writing Session", pillar: "Skill & Professional Dev", facilitator: "Litan Kumar Ghosal, Asst. Manager - HR & Admin, PRAN-RFL Group", timeline: "October 2026", category: "Workshops & Skills" },
  { sl: "30", title: "AI Literacy 101: Navigating Modern AI Tools", pillar: "Skill & Professional Dev", facilitator: "Lead Tech Facilitator / AI Specialist", timeline: "October 2026", category: "Workshops & Skills" },
  { sl: "31", title: "Building a Successful Career: National & Global", pillar: "Mentorship & Career Strategy", facilitator: "Yusuf Arefin, Senior Corporate Executive / Media Professional", timeline: "October 2026", category: "Career & Corporate" },
];

export const HISTORICAL_EVENTS_2017_2026: HistoricalEventItem[] = [
  { date: "Dec 11, 2026", title: "Mindscape: Explore the World Within Your Mind (with Asshash Health)", location: "Google Meet (Virtual)" },
  { date: "Dec 02, 2026", title: "Parliamentary Debate Workshop (সংসদীয় বিতর্কের বৃত্তান্ত)", location: "Debate Wing" },
  { date: "Dec 01, 2026", title: "Fahad’s Tutorial x GSTUCC — FT IELTS Lab E-Learning Partnership", location: "Online" },
  { date: "Nov 22, 2026", title: "বিতর্ক, একটি যৌক্তিক তত্ত্ব — Debating & Public Speaking Wing Session", location: "Google Meet" },
  { date: "Oct 18, 2026", title: "Freshers’ Presentation Competition 3.0", location: "Auditorium Hall" },
  { date: "Sep 15, 2026", title: "Grand Freshers’ Reception & Community Gala 2026", location: "Club Seminar Hall" },
  { date: "Sep 11, 2026", title: "Freshers’ Skill Development Masterclass", location: "Training Hall" },
  { date: "Aug 05, 2026", title: "GSTU Career Club | General Member Recruitment 2026", location: "Club Desk" },
  { date: "Jul 09, 2026", title: "Building a Successful Career: Insights from National and Global Experiences", location: "Hybrid" },
  { date: "Jun 2026", title: "Spoken English Offline Practice Lab", location: "Campus Lawn" },
  { date: "May 15, 2026", title: "Fresher’s Presentation Competition 2.0", location: "In-Person" },
  { date: "2026", title: "GSTUCC First-Ever Entrepreneurship Fair 2026", location: "Campus Quadrangle" },
  { date: "2026", title: "Industry-Academia Collaboration Conference 2026", location: "Conference Grounds" },
  { date: "Dec 2025", title: "GSTUCC Organizing Committee Coordination & Campus Outreach", location: "Executive Hall" },
  { date: "Jul 2025", title: "Deep Dive into Blockchain — Certificate Ceremony", location: "Seminar Room" },
  { date: "Jan 10, 2025", title: "Inter Department Fresher Presentation Competition - 2025", location: "In-Person" },
  { date: "Nov 19, 2024", title: "General Member Recruitment 2024–2025", location: "Club Desk" },
  { date: "Jul 10, 2024", title: "Presentation Competition", location: "In-Person" },
  { date: "Jun 06, 2024", title: "Entrepreneurial Leadership And Social Work", location: "Seminar" },
  { date: "May 11, 2024", title: "Workshop on CA & CMA Professional Degrees", location: "Academic Seminar Room" },
  { date: "Mar 08, 2024", title: "EYE: Excel Your Excellence", location: "Workshop" },
  { date: "Dec 02, 2023", title: "General Member Recruitment 2023–2024", location: "Club Desk" },
  { date: "Nov 04, 2023", title: "Career BoostUp with Gazi Mizanur Rahman", location: "Room 117" },
  { date: "Jun 20, 2023", title: "Multi Destination Education Fair 2023 (Unimust International Ltd.)", location: "Campus Auditorium" },
  { date: "Jun 07, 2023", title: "Professional Growth Program 1.0", location: "Room 307" },
  { date: "Mar 18, 2023", title: "Career Guideline for Freshers", location: "Seminar" },
  { date: "Dec 23, 2022", title: "Bank, BCS Job Preparation & Higher Study Grooming with Saifur’s Sir", location: "Gopalganj" },
  { date: "Nov 19, 2022", title: "Career Session on Professional Grooming & Presentation Skills (Jalal Uddin & Hasan Ahmad)", location: "Central Seminar Gallery" },
  { date: "Jun 12, 2022", title: "General Member Recruitment 2.0", location: "Club Desk" },
  { date: "Mar 26, 2022", title: "Independence Day Public Speaking Competition", location: "Contest" },
  { date: "Feb 01, 2022", title: "Microsoft Excellence Workshop", location: "Tech Lab" },
  { date: "Dec 24, 2021", title: "Seminar On IELTS & Spoken English (RightSight Education)", location: "Seminar" },
  { date: "Dec 2021", title: "Strategic Planning Meeting with Founding Advisor Imran Hossain", location: "Advisory Room" },
  { date: "Oct 04, 2021", title: "Live Webinar — Higher Studies & University Search Process in the USA", location: "Online" },
  { date: "Sep 27, 2021", title: "Recruitment 4.0 — Career Club Intake", location: "Club Desk" },
  { date: "Aug 13, 2021", title: "Reformer 1.0 — Intra-University Business Case Competition", location: "Competition" },
  { date: "Jul 16, 2021", title: "Webinar on Social Media Awareness", location: "Online" },
  { date: "Aug 16, 2017", title: "Early Club Planning & Lab Session", location: "Computer Lab" },
  { date: "Jul 18, 2017", title: "Entrepreneurship Club Member Recruitment 2017", location: "Inaugural Intake" },
  { date: "Apr 21, 2017", title: "Founding Campus Team Group Gathering", location: "Inaugural Campus Hall" },
  { date: "Apr 19, 2017", title: "Entrepreneurial Talk (Founding Program — 160+ Participants)", location: "Inaugural Event" },
];
