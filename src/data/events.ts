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

// Curated chronological group-photo sequence (2017–2026) — includes D:\New folder & verified Facebook highlights
export const HERO_GROUP_PHOTOS: HeroGroupPhoto[] = [
  {
    id: "hero-2026-vc-meeting",
    year: "2026",
    date: "2026",
    title: "Courtesy Call & Strategic Briefing with Honourable Vice-Chancellor",
    subtitle:
      "Executive Board and Faculty Advisors presenting GSTU Career Club's annual roadmap and initiatives with the Honourable Vice-Chancellor.",
    category: "Leadership",
    image: "/images/events/new_meeting_with_vc_sir.webp",
  },
  {
    id: "hero-2026-fpc-3",
    year: "2026",
    date: "Nov 2026",
    title: "Freshers’ Presentation Competition 3.0 — Certificate Ceremony",
    subtitle:
      "Finalists, adjudicators, and club organizers celebrating certificate awardees of Freshers’ Presentation Competition 3.0.",
    category: "Competitions",
    image: "/images/events/new_fpc_3_0_certificates.webp",
  },
  {
    id: "hero-2026-general-meeting",
    year: "2026",
    date: "2026",
    title: "Club General Meeting at Campus Shaheed Minar",
    subtitle:
      "Members and executives gathered on campus for policy alignment, wing coordination, and upcoming program planning.",
    category: "Community",
    image: "/images/events/new_general_meeting.webp",
  },
  {
    id: "hero-2026-advisor-meeting",
    year: "2026",
    date: "2026",
    title: "Executive Consultation with Advisory Council",
    subtitle:
      "Executive Board members consulting with Founding Advisor and Faculty Advisors on club growth and institutional programs.",
    category: "Governance",
    image: "/images/events/new_meeting_with_advisor.webp",
  },
  {
    id: "hero-2026-picnic",
    year: "2026",
    date: "2026",
    title: "Annual Club Picnic & Community Gathering",
    subtitle:
      "Faculty advisors, executive board, and club members celebrating fellowship during an evening campus gathering.",
    category: "Community",
    image: "/images/events/new_club_picnic.webp",
  },
  {
    id: "hero-2026-excel-edutech",
    year: "2026",
    date: "Oct 31, 2026",
    title: "Workshop on Excel & Data Essentials (w/ Excel EduTech)",
    subtitle:
      "Hands-on Microsoft Excel and data essentials workshop building analytical fluency for GSTU students.",
    category: "Workshops & Skills",
    image: "/images/events/fb_2026_excel_data_essentials.webp",
  },
  {
    id: "hero-2026-reception",
    year: "2026",
    date: "Sep 15, 2026",
    title: "Grand Freshers’ Reception & Community Gala",
    subtitle:
      "Advisors, committee members, and newly inducted freshers united under Join & Grow With Us.",
    category: "Community",
    image: "/images/events/club_banner_group.webp",
  },
  {
    id: "hero-2026-entrepreneurship",
    year: "2026",
    date: "2026",
    title: "First-Ever Entrepreneurship Fair 2026",
    subtitle:
      "Faculty advisors and student entrepreneurs showcasing campus ventures and startup booths.",
    category: "Entrepreneurship",
    image: "/images/events/event_entrepreneurship_fair_2026.webp",
  },
  {
    id: "hero-2026-industry-academia",
    year: "2026",
    date: "2026",
    title: "Industry-Academia Collaboration Conference 2026",
    subtitle:
      "Corporate HR leaders, faculty mentors, and student executives discussing career readiness.",
    category: "Career & Corporate",
    image: "/images/events/event_industry_academia_2026.webp",
  },
  {
    id: "hero-2025-citybank",
    year: "2025",
    date: "Sep 10, 2025",
    title: "Youth Festival 2025 — Financial Literacy Program (w/ City Bank PLC)",
    subtitle:
      "Campus financial literacy awareness seminar hosted in collaboration with City Bank PLC.",
    category: "Career & Corporate",
    image: "/images/events/fb_2025_citybank_financial_literacy.webp",
  },
  {
    id: "hero-2025-iftar",
    year: "2025",
    date: "Mar 8, 2025",
    title: "Iftar Mahfil 2025 on Campus Field",
    subtitle:
      "Annual Ramadan Iftar gathering bringing club members and alumni together in unity.",
    category: "Community",
    image: "/images/events/fb_2025_iftar_mahfil.webp",
  },
  {
    id: "hero-2024-leadership",
    year: "2024",
    date: "Oct 2, 2024",
    title: "Leadership Development Program (In Memory of Quazi Moshiur Rahman Sir)",
    subtitle:
      "Multi-session leadership training cohort dedicated to the memory of our beloved faculty advisor.",
    category: "Workshops & Skills",
    image: "/images/events/fb_2024_leadership_dev_program.webp",
  },
  {
    id: "hero-2023-yci-award",
    year: "2023",
    date: "Jul 29, 2023",
    title: "YCI Leadership Award 2023 — Top 15 Club Nationwide",
    subtitle:
      "Recognized among the Top 15 university clubs out of 300+ clubs nationwide at the YCI Leadership Summit.",
    category: "Career & Corporate",
    image: "/images/events/fb_2023_yci_leadership_award.webp",
  },
  {
    id: "hero-2023-edufair",
    year: "2023",
    date: "Jun 20, 2023",
    title: "Multi Destination Education Fair 2023",
    subtitle:
      "Higher-study seminar group portrait with Unimust International mentors.",
    category: "Higher Studies",
    image: "/images/hero_highlights/fb_2023_edu_fair_group.webp",
  },
  {
    id: "hero-2022-grooming",
    year: "2022",
    date: "Nov 19, 2022",
    title: "Professional Grooming & Presentation Skills",
    subtitle:
      "Career development seminar cohort with invited corporate speakers.",
    category: "Career & Corporate",
    image: "/images/hero_highlights/fb_2022_professional_grooming.webp",
  },
  {
    id: "hero-2021-agm",
    year: "2021",
    date: "Dec 28, 2021",
    title: "Annual General Meeting (AGM) 2021",
    subtitle:
      "Members and leaders gathered for the Annual General Meeting in Gopalganj.",
    category: "Community",
    image: "/images/events/fb_2021_agm.webp",
  },
  {
    id: "hero-2017-founding",
    year: "2017",
    date: "Apr 21, 2017",
    title: "Founding Campus Team Group Gathering",
    subtitle:
      "Inaugural GSTUCC organizers and early mentors celebrating the club launch.",
    category: "Founding Era",
    image: "/images/hero_highlights/fb_2017_founding_team.webp",
  },
];

// Ordered newest-first so "Recent Events" always displays the latest verified flagship events
export const FEATURED_EVENTS: FeaturedEvent[] = [
  {
    id: "mindscape-2026",
    title: "Mindscape: Explore the World Within Your Mind",
    date: "December 11, 2026",
    venue: "Google Meet (Virtual)",
    category: "Wellbeing & Campus",
    speakerOrPartner: "S. M. Shohidul Islam Hridoy, Asshash Health",
    image: "/images/events/event_student_wellbeing.webp",
    summary:
      "Guided mental wellbeing session introducing the 5-4-3-2-1 stress-reset method and healthy study habits with an Asshash Health counselor.",
    source: "Official Facebook Page (Dec 2026)",
  },
  {
    id: "meeting-with-vc-sir-2026",
    title: "Courtesy Call & Strategic Briefing with Honourable VC Sir",
    date: "November 2026",
    venue: "Office of the Vice-Chancellor, GSTU",
    category: "Career & Corporate",
    speakerOrPartner: "Honourable Vice-Chancellor, Faculty Advisors & Executive Board",
    image: "/images/events/new_meeting_with_vc_sir.webp",
    summary:
      "Executive Committee leaders and Faculty Advisors met with the Honourable Vice-Chancellor of GSTU to present the club's 2026–27 career roadmap, upcoming campus job fair plans, and student skill development initiatives.",
    source: "Official Club Photography Archive",
  },
  {
    id: "fpc-3",
    title: "Freshers’ Presentation Competition 3.0",
    date: "Oct – Nov 2026",
    venue: "Department Seminar Room & Auditorium",
    category: "Competitions",
    speakerOrPartner: "Organizing Committee & Adjudication Panel",
    image: "/images/events/new_fpc_3_0_certificates.webp",
    summary:
      "Multi-round team speaking and slide storytelling contest giving first-year students live jury feedback, certificates, and a BDT 10,000 prize pool.",
    source: "Official Club Archive & Facebook",
  },
  {
    id: "excel-data-essentials-2026",
    title: "Workshop on Excel & Data Essentials: From Basics to Confidence",
    date: "October 31, 2026",
    venue: "GSTU Campus Seminar Room",
    category: "Workshops & Skills",
    speakerOrPartner: "Excel EduTech & GSTU Career Club",
    image: "/images/events/fb_2026_excel_data_essentials.webp",
    summary:
      "Hands-on workshop co-hosted with Excel EduTech equipping students with practical spreadsheet formulas, clean data analysis, and workplace reporting skills.",
    source: "Official Facebook Page (Oct 2026)",
  },
  {
    id: "cv-writing-litan-2026",
    title: "Professional CV Writing Session with PRAN-RFL HR",
    date: "October 9, 2026",
    venue: "Campus Training Hall",
    category: "Career & Corporate",
    speakerOrPartner: "Litan Kumar Ghosal, Assistant Manager – HR, PRAN-RFL Group",
    image: "/images/events/fb_2026_cv_writing_litan.webp",
    summary:
      "Interactive resume workshop walking students through recruiter screening habits, ATS formatting, and clear achievement-based CV writing.",
    source: "Official Facebook Page (Oct 2026)",
  },
  {
    id: "meeting-with-advisor-2026",
    title: "Executive Consultation with Advisory Council",
    date: "October 2026",
    venue: "Faculty Advisory Conference Room",
    category: "Wellbeing & Campus",
    speakerOrPartner: "Founding Advisor & Faculty Advisory Council",
    image: "/images/events/new_meeting_with_advisor.webp",
    summary:
      "Strategic coordination meeting between the Executive Board and Faculty Advisors reviewing wing operations, institutional governance, and upcoming student programs.",
    source: "Official Club Photography Archive",
  },
  {
    id: "general-meeting-2026",
    title: "GSTU Career Club General Meeting & Policy Briefing",
    date: "September 2026",
    venue: "Campus Shaheed Minar, GSTU",
    category: "Wellbeing & Campus",
    speakerOrPartner: "Executive Committee & General Members",
    image: "/images/events/new_general_meeting.webp",
    summary:
      "Campus-wide general meeting uniting members and organizers to coordinate wing calendars, member recruitment follow-ups, and semester flagship events.",
    source: "Official Club Photography Archive",
  },
  {
    id: "club-picnic-2026",
    title: "Annual Club Picnic & Community Gathering",
    date: "2026",
    venue: "GSTU Campus Grounds",
    category: "Wellbeing & Campus",
    speakerOrPartner: "Advisors, Executive Committee & Members",
    image: "/images/events/new_club_picnic.webp",
    summary:
      "Evening fellowship gathering and club picnic strengthening community bonds across faculty mentors, executive leads, and active members.",
    source: "Official Club Photography Archive",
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
      "Annual gathering welcoming newly inducted members into our wings while honoring outgoing committee leaders.",
    source: "Funding Proposal & All Info PDF",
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
      "Two-day beginner workshop helping new freshers build teamwork, slide formatting, workplace etiquette, and earn completion certificates.",
    source: "Funding Proposal & All Info PDF",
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
      "Peer-led outdoor practice circle helping members speak English more naturally and comfortably in front of others.",
    source: "Official Facebook Page",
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
      "Student founders, campus startups, and creative venture booths coming together for GSTU Career Club's first Entrepreneurship Fair.",
    source: "All Info PDF",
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
      "Connecting student skills with industry expectations to open up internships, mentoring, and graduate job paths.",
    source: "All Info PDF",
  },
  {
    id: "gstu-job-fair-2025",
    title: "GSTU Job Fair 2025",
    date: "December 10, 2025",
    venue: "Gopalganj Science and Technology University Campus",
    category: "Career & Corporate",
    speakerOrPartner: "GSTU Career Club & Participating Recruiters",
    image: "/images/events/fb_2025_gstu_job_fair.webp",
    summary:
      "Campus-wide hiring and career expo connecting graduating students directly with corporate recruiters, HR panels, and career booths.",
    source: "Official Facebook Page (Dec 2025)",
  },
  {
    id: "citybank-financial-literacy-2025",
    title: "Youth Festival 2025 — Financial Literacy Program",
    date: "September 10, 2025",
    venue: "GSTU Campus Seminar Hall",
    category: "Career & Corporate",
    speakerOrPartner: "City Bank PLC (Gopalganj Branch) & GSTU Career Club",
    image: "/images/events/fb_2025_citybank_financial_literacy.webp",
    summary:
      "Financial literacy awareness seminar organized in partnership with City Bank PLC helping university students master personal finance, digital banking, and savings habits.",
    source: "Official Facebook Page (Sep 2025)",
  },
  {
    id: "fellowship-day-2025",
    title: "Fellowship Day 2K25",
    date: "August 7, 2025",
    venue: "GSTU Cafeteria Premises",
    category: "Wellbeing & Campus",
    speakerOrPartner: "GSTU Career Club Community",
    image: "/images/events/fb_2025_fellowship_day.webp",
    summary:
      "Annual fellowship gathering celebrating friendship, teamwork, and shared memories among club members across batches.",
    source: "Official Facebook Page (Aug 2025)",
  },
  {
    id: "blockchain-cert-2025",
    title: "Deep Dive into Blockchain — Certificate Ceremony",
    date: "July 2025",
    venue: "Campus Seminar Room",
    category: "Workshops & Skills",
    speakerOrPartner: "NonAcademy & GSTUCC Tech Wing",
    image: "/images/hero_highlights/fb_2025_blockchain_cert.webp",
    summary:
      "Hands-on blockchain workshop cohort completing core distributed ledger lessons and receiving completion certificates.",
    source: "Official Facebook Page (Jul 2025)",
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
    source: "All Info PDF",
  },
  {
    id: "academic-research-101-2025",
    title: "Academic Research 101: A Roadmap for Beginners",
    date: "June 4, 2025",
    venue: "Google Meet (Virtual)",
    category: "Higher Studies",
    speakerOrPartner: "Rohan Hassan Panna (President 2024–25)",
    image: "/images/events/fb_2025_academic_research_101.webp",
    summary:
      "Beginner-friendly research seminar guiding undergraduates through topic selection, literature reviews, and structuring publishable academic papers.",
    source: "Official Facebook Page (Jun 2025)",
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
    source: "All Info PDF",
  },
  {
    id: "farewell-reception-2025",
    title: "Farewell and Fresher Reception Program 2025",
    date: "May 8, 2025",
    venue: "GSTU Auditorium",
    category: "Wellbeing & Campus",
    speakerOrPartner: "GSTU Career Club Leadership & Advisors",
    image: "/images/events/fb_2025_farewell_reception.webp",
    summary:
      "Formal reception welcoming incoming freshers into club wings and honoring graduating seniors with appreciation crests.",
    source: "Official Facebook Page (May 2025)",
  },
  {
    id: "iftar-mahfil-2025",
    title: "Iftar Mahfil 2025",
    date: "March 8, 2025",
    venue: "GSTU Central Campus Field",
    category: "Wellbeing & Campus",
    speakerOrPartner: "GSTU Career Club Members & Alumni",
    image: "/images/events/fb_2025_iftar_mahfil.webp",
    summary:
      "Annual Ramadan Iftar gathering hosted on campus bringing members, committee leads, and alumni together in fellowship.",
    source: "Official Facebook Page (Mar 2025)",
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
      "Practical training covering 30+ AI tools for everyday research, writing, productivity, and early-career workflows.",
    source: "All Info PDF & Funding Proposal",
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
      "Guiding student researchers step by step through literature reviews, paper writing, and international journal publishing.",
    source: "All Info PDF",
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
      "First-year CV competition paired with live HR feedback, prizes, and practical resume review clinics.",
    source: "All Info PDF",
  },
  {
    id: "leadership-dev-2024",
    title: "Leadership Development Program (In Memory of Quazi Moshiur Rahman Sir)",
    date: "October 2, 2024",
    venue: "GSTU Academic Seminar Hall",
    category: "Workshops & Skills",
    speakerOrPartner: "GSTU Career Club Organizers & Mentors",
    image: "/images/events/fb_2024_leadership_dev_program.webp",
    summary:
      "Multi-session leadership training and Best Organizer recognition program dedicated in respectful memory of late faculty advisor Quazi Moshiur Rahman Sir.",
    source: "Official Facebook Page (Oct 2024)",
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
      "Practical career session explaining ICAB and ICMAB exam routes, articleship planning, and finance career growth.",
    source: "Official Facebook Page (May 2024)",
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
    source: "All Info PDF",
  },
  {
    id: "farewell-reception-2024",
    title: "Farewell and Reception Programme 2024",
    date: "January 19, 2024",
    venue: "Campus Seminar Hall",
    category: "Wellbeing & Campus",
    speakerOrPartner: "Executive Committee 2022–23 & 2023–24",
    image: "/images/events/fb_2024_farewell_reception.webp",
    summary:
      "Annual leadership handover ceremony honoring the outgoing 2022–23 committee and welcoming the newly appointed 2023–24 Executive Committee.",
    source: "Official Facebook Page (Jan 2024)",
  },
  {
    id: "picnic-winter-2023",
    title: "Club Picnic 2023 & Winter Evening",
    date: "December 23–24, 2023",
    venue: "Gobra Campus Premises",
    category: "Wellbeing & Campus",
    speakerOrPartner: "Career Club Members & Executive Team",
    image: "/images/events/fb_2023_picnic_winter.webp",
    summary:
      "Year-end winter evening and club picnic bringing members together for games, music, and fellowship.",
    source: "Official Facebook Page (Dec 2023)",
  },
  {
    id: "utc-linkedin-interview-2023",
    title: "Effective Interview Skills & How to Rock Your LinkedIn Profile",
    date: "December 13, 2023",
    venue: "Online Workshop",
    category: "Career & Corporate",
    speakerOrPartner: "Dr. Mohammad Ariful Islam & Md. Mizanur Rahaman Rian, UTC Global Academy",
    image: "/images/events/fb_2023_utc_linkedin_interview.webp",
    summary:
      "Joint workshop with UTC Global Academy helping students optimize LinkedIn profiles and answer structured corporate interviews.",
    source: "Official Facebook Page (Dec 2023)",
  },
  {
    id: "yci-leadership-award-2023",
    title: "YCI Leadership Award 2023 — Top 15 Club Nationwide",
    date: "July 28–29, 2023",
    venue: "Youth Career Institute Leadership Summit",
    category: "Career & Corporate",
    speakerOrPartner: "Youth Career Institute (YCI) Bangladesh",
    image: "/images/events/fb_2023_yci_leadership_award.webp",
    summary:
      "Recognized among the Top 15 university clubs nationwide out of 300+ clubs across 100+ institutions at the YCI Leadership Summit 2023.",
    source: "Official Facebook Page (Jul 2023)",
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
      "Campus study-abroad counseling fair helping students explore overseas universities, SOP writing, and scholarship options.",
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
      "Multi-session career workshop covering clear CV writing, interview confidence, and workplace habits for club members.",
    source: "Official Facebook Page (Jun 2023)",
  },
  {
    id: "excelsome-ai-webinar-2023",
    title: "Webinar on Artificial Intelligence & Future Careers",
    date: "June 5, 2023",
    venue: "Online Webinar",
    category: "Workshops & Skills",
    speakerOrPartner: "Excelsome & GSTU Career Club",
    image: "/images/events/fb_2023_excelsome_ai_webinar.webp",
    summary:
      "Collaborative AI awareness webinar introducing students to real-world artificial intelligence applications in business, design, and early careers.",
    source: "Official Facebook Page (Jun 2023)",
  },
  {
    id: "data-literacy-2023",
    title: "Basic Data Literacy Course & Workshop",
    date: "June 1–11, 2023",
    venue: "Online Training Series",
    category: "Workshops & Skills",
    speakerOrPartner: "Data Solution-360",
    image: "/images/events/fb_2023_data_literacy.webp",
    summary:
      "Multi-day foundational data literacy course hosted with Data Solution-360 introducing students to structured data thinking.",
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
      "Interactive campus seminar on workplace etiquette, confident presence, and effective slide delivery with invited professionals.",
    source: "Official Facebook Page (Nov 2022)",
  },
  {
    id: "career-therapy-2022",
    title: "Career Therapy: Fortify Your Career",
    date: "September 19, 2022",
    venue: "Inter-University Online Summit",
    category: "Career & Corporate",
    speakerOrPartner: "IUHRC, IUCC, JnU Marketing Club & Army IBA CEC",
    image: "/images/events/fb_2022_career_therapy.webp",
    summary:
      "Inter-university career alliance summit uniting five campus organizations to guide students on career strategy and networking.",
    source: "Official Facebook Page (Sep 2022)",
  },
  {
    id: "agm-2021",
    title: "Annual General Meeting (AGM) 2021",
    date: "December 28, 2021",
    venue: "Gopalganj",
    category: "Wellbeing & Campus",
    speakerOrPartner: "Executive Committee 2021–22 & Club Members",
    image: "/images/events/fb_2021_agm.webp",
    summary:
      "Annual General Meeting bringing club members and leaders together to review annual achievements and plan campus-wide initiatives.",
    source: "Official Facebook Page (Dec 2021)",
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
    source: "All Info PDF & Facebook",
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
      "Milestone group gathering from the founding week of GSTU Career Club with our earliest organizers and mentors.",
    source: "Official Facebook Page (Apr 2017)",
  },
];

// Self-hosted captioned club gallery items (including D:\New folder & newly discovered FB photos)
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-vc-sir",
    title: "Courtesy Call with Honourable Vice-Chancellor",
    date: "November 2026",
    category: "Leadership",
    caption: "Executive Board and Advisors presenting GSTU Career Club's annual vision with Honourable VC Sir.",
    url: "/images/events/new_meeting_with_vc_sir.webp",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: "gal-fpc-3",
    title: "Freshers’ Presentation Competition 3.0 — Certificate Winners",
    date: "November 2026",
    category: "Competitions",
    caption: "Finalists and certificate winners celebrating at the Department of Marketing seminar room.",
    url: "/images/events/new_fpc_3_0_certificates.webp",
    span: "md:col-span-2",
  },
  {
    id: "gal-general-meeting",
    title: "Club General Meeting at Shaheed Minar",
    date: "September 2026",
    category: "Community",
    caption: "Active members and executives gathered at GSTU Shaheed Minar for our general meeting.",
    url: "/images/events/new_general_meeting.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-advisor-meeting",
    title: "Executive Consultation with Advisory Council",
    date: "October 2026",
    category: "Governance",
    caption: "Club leadership consulting with Founding Advisor and Faculty Advisors.",
    url: "/images/events/new_meeting_with_advisor.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-picnic",
    title: "Annual Club Picnic & Community Gathering",
    date: "2026",
    category: "Community",
    caption: "Warm evening gathering uniting faculty mentors, executives, and members.",
    url: "/images/events/new_club_picnic.webp",
    span: "md:col-span-2",
  },
  {
    id: "gal-excel",
    title: "Workshop on Excel & Data Essentials (w/ Excel EduTech)",
    date: "October 31, 2026",
    category: "Workshops",
    caption: "Hands-on Microsoft Excel and data skills cohort on campus.",
    url: "/images/events/fb_2026_excel_data_essentials.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-citybank",
    title: "Youth Festival 2025 — Financial Literacy (w/ City Bank PLC)",
    date: "September 10, 2025",
    category: "Corporate",
    caption: "Students attending our joint Financial Literacy session with City Bank PLC.",
    url: "/images/events/fb_2025_citybank_financial_literacy.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-2",
    title: "Entrepreneurship Fair 2026",
    date: "2026",
    category: "Entrepreneurship",
    caption: "Advisors, mentors, and Executive Committee celebrating student entrepreneurs.",
    url: "/images/events/event_entrepreneurship_fair_2026.webp",
    span: "md:col-span-2",
  },
  {
    id: "gal-1",
    title: "Grand Freshers’ Reception & Community Gala",
    date: "September 15, 2026",
    category: "Community",
    caption: "Club executives, advisors, and members united under 'Join and Grow with Us'.",
    url: "/images/events/club_banner_group.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-yci",
    title: "YCI Leadership Award 2023 — Top 15 Club Nationwide",
    date: "July 29, 2023",
    category: "Recognition",
    caption: "Representing GSTU Career Club among the Top 15 university clubs nationwide.",
    url: "/images/events/fb_2023_yci_leadership_award.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-4",
    title: "Industry-Academia Collaboration Conference 2026",
    date: "2026",
    category: "Corporate",
    caption: "Connecting student talent with national corporate recruiters and industry mentors.",
    url: "/images/events/event_industry_academia_2026.webp",
    span: "md:col-span-1",
  },
  {
    id: "gal-leadership-2024",
    title: "Leadership Development Program 2024",
    date: "October 2, 2024",
    category: "Leadership",
    caption: "Dedicated in memory of late faculty advisor Quazi Moshiur Rahman Sir.",
    url: "/images/events/fb_2024_leadership_dev_program.webp",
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
  { date: "Dec 20, 2026", title: "Roadmap to a Successful Banking Career (with Md Saiful Islam, City Bank PLC)", location: "Career Session" },
  { date: "Dec 2026", title: "Cracking the Code to Fully Funded Graduate Admissions in the USA", location: "Higher Studies Session" },
  { date: "Dec 11, 2026", title: "Mindscape: Explore the World Within Your Mind (with Asshash Health)", location: "Google Meet (Virtual)" },
  { date: "Dec 02, 2026", title: "Parliamentary Debate Workshop (সংসদীয় বিতর্কের বৃত্তান্ত)", location: "Debate Wing" },
  { date: "Dec 01, 2026", title: "Fahad’s Tutorial x GSTUCC — FT IELTS Lab E-Learning Partnership", location: "Online" },
  { date: "Nov 25–27, 2026", title: "Online Poetry Recitation Competition", location: "Cultural Wing" },
  { date: "Nov 22, 2026", title: "বিতর্ক, একটি যৌক্তিক তত্ত্ব — Debating & Public Speaking Wing Session", location: "Google Meet" },
  { date: "Oct 31, 2026", title: "Workshop on Excel & Data Essentials: From Basics to Confidence (with Excel EduTech)", location: "Campus Seminar Room" },
  { date: "Oct 18, 2026", title: "Freshers’ Presentation Competition 3.0", location: "Auditorium Hall" },
  { date: "Oct 09, 2026", title: "Professional CV Writing Session with Litan Kumar Ghosal (PRAN-RFL HR)", location: "Training Hall" },
  { date: "Sep 15, 2026", title: "Grand Freshers’ Reception & Community Gala 2026", location: "Club Seminar Hall" },
  { date: "Sep 11, 2026", title: "Freshers’ Skill Development Masterclass", location: "Training Hall" },
  { date: "Aug 05, 2026", title: "GSTU Career Club | General Member Recruitment 2026", location: "Club Desk" },
  { date: "Jul 09, 2026", title: "Building a Successful Career: Insights from National and Global Experiences", location: "Hybrid" },
  { date: "Jun 03, 2026", title: "Creaventure 4.0: National Idea Pitching Competition (Roadshow w/ DUEDC)", location: "Online" },
  { date: "Jun 2026", title: "Spoken English Offline Practice Lab", location: "Campus Lawn" },
  { date: "May 15, 2026", title: "Fresher’s Presentation Competition 2.0", location: "In-Person" },
  { date: "Jan 07, 2026", title: "MoU Signing with English Carnival Bangladesh", location: "Partnership Desk" },
  { date: "Dec 10, 2025", title: "GSTU Job Fair 2025 (877+ Student Responses)", location: "GSTU Campus" },
  { date: "Sep 10, 2025", title: "Youth Festival 2025 — Financial Literacy Program (with City Bank PLC)", location: "Seminar Hall" },
  { date: "Aug 07, 2025", title: "Fellowship Day 2K25", location: "GSTU Cafeteria" },
  { date: "Jul 14, 2025", title: "World Study Opportunities Fair 2025", location: "Room 305" },
  { date: "Jul 06, 2025", title: "YSSE 14th Batch Virtual Internship Recruitment Road-Show", location: "Campus Roadshow" },
  { date: "Jul 2025", title: "Deep Dive into Blockchain — Certificate Ceremony", location: "Seminar Room" },
  { date: "Jun 04, 2025", title: "Academic Research 101: A Roadmap for Beginners", location: "Google Meet" },
  { date: "May 08, 2025", title: "Farewell and Fresher Reception Program 2025", location: "GSTU Auditorium" },
  { date: "Mar 29, 2025", title: "Book Adda Session-02", location: "Reading Circle" },
  { date: "Mar 08, 2025", title: "Iftar Mahfil 2025", location: "Central Campus Field" },
  { date: "Jan 10, 2025", title: "Inter Department Fresher Presentation Competition - 2025", location: "In-Person" },
  { date: "Nov 19, 2024", title: "General Member Recruitment 2024–2025", location: "Club Desk" },
  { date: "Oct 02, 2024", title: "Leadership Development Program (In Memory of Quazi Moshiur Rahman Sir)", location: "Campus Seminar Hall" },
  { date: "Aug 20, 2024", title: "Professional CV Writing Workshop (with TalentTracker Limited)", location: "Career Session" },
  { date: "Jul 14, 2024", title: "Webinar on Emotional Intelligence", location: "Online" },
  { date: "Jul 10, 2024", title: "Presentation Competition & Public Speaking Session 3.0", location: "In-Person" },
  { date: "Jun 06, 2024", title: "Entrepreneurial Leadership And Social Work", location: "Seminar" },
  { date: "May 11, 2024", title: "Workshop on CA & CMA Professional Degrees", location: "Academic Seminar Room" },
  { date: "Apr 17, 2024", title: "Eid Adda with Jhankar Mahbub", location: "Live Online Session" },
  { date: "Mar 08, 2024", title: "EYE: Excel Your Excellence", location: "Workshop" },
  { date: "Feb 2024", title: "Language Day Speech Competition & Speech Writing Skill Session", location: "Competition" },
  { date: "Jan 19, 2024", title: "Farewell and Reception Programme 2024", location: "Campus Seminar Hall" },
  { date: "Dec 23–24, 2023", title: "Club Picnic 2023 & Winter Evening", location: "Gobra Campus" },
  { date: "Dec 13, 2023", title: "Effective Interview Skills & LinkedIn Profile Workshop (with UTC Global Academy)", location: "Online" },
  { date: "Nov 04, 2023", title: "Career BoostUp with Gazi Mizanur Rahman", location: "Room 117" },
  { date: "Sep 28, 2023", title: "Master the Art of Resume Writing (with SolDev Academy)", location: "Workshop" },
  { date: "Sep 09, 2023", title: "Career Adda with Injamul Haque", location: "Interactive Talk" },
  { date: "Aug 10–23, 2023", title: "Quiz Contest 2023", location: "Online Competition" },
  { date: "Aug 01, 2023", title: "Training Session: Organizational Behaviour", location: "Internal Workshop" },
  { date: "Jul 28–29, 2023", title: "YCI Leadership Award 2023 — Top 15 Club Nationwide Recognition", location: "National Summit" },
  { date: "Jun 20, 2023", title: "Multi Destination Education Fair 2023 (Unimust International Ltd.)", location: "Campus Auditorium" },
  { date: "Jun 07, 2023", title: "Professional Growth Program 1.0", location: "Room 307" },
  { date: "Jun 05, 2023", title: "Webinar on Artificial Intelligence (with Excelsome)", location: "Online Webinar" },
  { date: "Jun 01–11, 2023", title: "Basic Data Literacy Course (with Data Solution-360)", location: "Online Course" },
  { date: "Apr 06, 2023", title: "Iftar Mahfil 2023", location: "Central Field" },
  { date: "Mar 18, 2023", title: "Career Guideline for Freshers", location: "Seminar" },
  { date: "Feb 15, 2023", title: "Public Speaking Practice Session", location: "On-Campus" },
  { date: "Dec 23, 2022", title: "Bank, BCS Job Preparation & Higher Study Grooming with Saifur’s Sir", location: "Gopalganj" },
  { date: "Nov 19, 2022", title: "Career Session on Professional Grooming & Presentation Skills (Jalal Uddin & Hasan Ahmad)", location: "Central Seminar Gallery" },
  { date: "Sep 19, 2022", title: "Career Therapy: Fortify Your Career (with IUHRC & Partner Clubs)", location: "Inter-University" },
  { date: "Jun 05, 2022", title: "Importance of Digital Awareness for Smart Career", location: "Seminar" },
  { date: "Mar 26, 2022", title: "Independence Day Public Speaking & Online Quiz Competition", location: "Contest" },
  { date: "Feb 01, 2022", title: "Microsoft Excellence & PowerPoint Workshop", location: "Tech Lab" },
  { date: "Dec 28, 2021", title: "Annual General Meeting (AGM) 2021", location: "Gopalganj" },
  { date: "Dec 24, 2021", title: "Seminar On IELTS & Spoken English (RightSight Education)", location: "Seminar" },
  { date: "Oct 04, 2021", title: "Live Webinar — Higher Studies & University Search Process in the USA", location: "Online" },
  { date: "Aug 13, 2021", title: "Reformer 1.0 — Intra-University Business Case Competition", location: "Competition" },
  { date: "Jul 16, 2021", title: "Webinar on Social Media Awareness", location: "Online" },
  { date: "Dec 16, 2020", title: "Victory Day Special Discussion “৪৯ এ আমরা”", location: "Online" },
  { date: "Jul 26, 2018", title: "Puzzle Out 1.0", location: "Campus Contest" },
  { date: "Aug 16, 2017", title: "Early Club Planning & Lab Session", location: "Computer Lab" },
  { date: "Apr 21, 2017", title: "Founding Campus Team Group Gathering", location: "Inaugural Campus Hall" },
  { date: "Apr 19, 2017", title: "Entrepreneurial Talk (Founding Program — 160+ Participants)", location: "Inaugural Event" },
];
