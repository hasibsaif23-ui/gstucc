export interface StatMetric {
  id: string;
  label: string;
  value: string;
  numericTarget: number;
  suffix: string;
  caption: string;
  code: string;
}

export interface WingInfo {
  code: string;
  name: string;
  sourceLabel: string;
  status: string;
  focus: string;
  highlights: string[];
}

export interface MilestoneItem {
  id: string;
  date: string;
  title: string;
  description: string;
  tag: string;
}

export const CLUB_IDENTITY = {
  name: "GSTU Career Club",
  shortName: "GSTUCC",
  formerNames: ["BSMRSTU Entrepreneurship Club (2017)", "BSMRSTU Career Club (2021–2024)"],
  tagline: "Join and Grow with Us",
  foundedDate: "April 19, 2017",
  aboutText:
    "GSTU Career Club is a student-led, non-profit organization dedicated to empowering students with essential skills, knowledge, and opportunities for their future careers. Through both online and offline initiatives, the club provides career-related guidance, mentorship, and resources—strengthening professional competence by connecting students with corporate realities, research, entrepreneurship, and leadership.",
  contacts: {
    primaryEmail: "gstuccofficial@gmail.com",
    universityEmail: "careerclub@gstu.edu.bd",
    officialPhone: "+8801760-984065",
    pagePhone: "01776-523864",
    location: "Gobra, Gopalganj-8100, Bangladesh",
    facebookUrl: "https://www.facebook.com/bsmrstucc.org",
    facebookAltSlug: "https://www.facebook.com/gstucc.org/",
    facebookFollowers: "7.3K+ followers",
    facebookGroupName: "গোবিপ্রবি ক্যারিয়ার ক্লাব ।। GSTU Career Club",
    facebookGroupMembers: "5.8K+ members",
    youtubeUrl: "https://www.youtube.com/@gstucareerclub",
  },
};

// Isolated strictly for the dedicated "About GSTU" sub-section inside /about and About overview
export const ABOUT_GSTU_INFO = {
  title: "Gopalganj Science & Technology University (GSTU)",
  established: "2011",
  renamedToGstu: "January 2025",
  campusArea: "55 Acres",
  location: "Gobra, Gopalganj, Bangladesh",
  motto: "Learn, Think, Innovate",
  sealImage: "/images/brand/gstu_university_seal.webp",
  campusImage: "/images/campus/gstu_campus_about.webp",
  paragraphs: [
    "Gopalganj Science & Technology University (GSTU) is one of the promising public universities of Bangladesh, with a strong emphasis on modern education, research, and innovation in diverse fields of science, technology, and beyond.",
    "Established in 2011 on a picturesque 55-acre campus in Gobra, Gopalganj, the university was officially renamed Gopalganj Science & Technology University (GSTU) in January 2025. It offers undergraduate and postgraduate education (including M.Sc., M.Phil., and Ph.D. programs) across 8 faculties and 33 departments.",
    "Equipped with facilities including the Ekushee February Library Center, modern laboratories, classrooms, and residential halls—guided by the motto “Learn, Think, Innovate”—GSTU advances national and global sustainable development.",
  ],
};

// Mandatory figures specified by Section 10 of project requirements
export const MANDATORY_STATS: StatMetric[] = [
  {
    id: "members",
    code: "KPI.01",
    label: "Total Members",
    value: "5,000+",
    numericTarget: 5000,
    suffix: "+",
    caption: "Active student members empowered through skill clinics, bootcamps & peer mentoring.",
  },
  {
    id: "alumni",
    code: "KPI.02",
    label: "Total Alumni",
    value: "3,000+",
    numericTarget: 3000,
    suffix: "+",
    caption: "Club alumni excelling in corporate firms, banking, civil service, and global academia.",
  },
  {
    id: "events",
    code: "KPI.03",
    label: "Total Events",
    value: "500+",
    numericTarget: 500,
    suffix: "+",
    caption: "Workshops, competitions, corporate talks, career fairs & flagship summits.",
  },
  {
    id: "collaborations",
    code: "KPI.04",
    label: "Collaborations",
    value: "50+",
    numericTarget: 50,
    suffix: "+",
    caption: "National corporations, EdTech innovators & inter-university club alliances.",
  },
];

export const CLUB_PRINCIPLES = [
  "Integrity",
  "Transparency",
  "Accountability",
  "Teamwork",
  "Respect",
  "Equal Opportunity",
  "Professionalism",
  "Inclusivity",
];

export const CLUB_MISSION_POINTS = [
  "Create structured career awareness and job-market readiness for aspiring students.",
  "Develop professional, technical, analytical, and interpersonal competencies.",
  "Connect students directly with corporate executives, partner organizations, alumni, and scholars.",
  "Promote leadership, entrepreneurship, creativity, and workplace innovation.",
  "Build high-value networking bridges through career expos and industry-academia dialogues.",
  "Deliver seminars, workshops, national competitions, and hands-on employability clinics.",
  "Foster undergraduate research culture, academic publishing, debating, and public speaking.",
  "Support students securing competitive internships, graduate placements, and global scholarships.",
  "Uphold ethical, non-political, inclusive, and responsible student leadership.",
];

export const CLUB_WINGS: WingInfo[] = [
  {
    code: "W.01",
    name: "School of Entrepreneurship Development",
    sourceLabel: "Constitution Art. 4.04A & Flagship School",
    status: "Active Wing",
    focus: "Venture ideation, startup pitching, business case solving, and flagship entrepreneurship showcases.",
    highlights: ["GSTU Entrepreneurship Fair 2026", "Future Founder Challenge", "Reformer 1.0 Business Case"],
  },
  {
    code: "W.02",
    name: "School of Spoken English & Communication",
    sourceLabel: "Constitution Art. 4.04B & Flagship School",
    status: "Active Weekly",
    focus: "Interactive offline labs and weekly online vocal articulation, formal introductions, and IELTS bootcamps.",
    highlights: ["Weekly Spoken English Sessions", "Communication Dev Programme 3.0", "FT IELTS Lab Partner"],
  },
  {
    code: "W.03",
    name: "School of Research & Publications",
    sourceLabel: "Flagship School & R&D Portfolio",
    status: "Academic Focus",
    focus: "Guiding students through research methodology, thesis writing, international journal publishing, and PhD tracks.",
    highlights: ["Write to Publish with Swinburne PhD Scholar", "The Road to UK Academia", "Methodology Roundtables"],
  },
  {
    code: "W.04",
    name: "Debating & Public Speaking Wing",
    sourceLabel: "Constitution Art. 4.04C",
    status: "Active Wing",
    focus: "Parliamentary debate workshops, logical argumentation, podium presence, and presentation competitions.",
    highlights: ["Parliamentary Debate Series (Dec 2026)", "Freshers’ Presentation Competition 2.0 & 3.0", "Mother Language Speech Contest"],
  },
  {
    code: "W.05",
    name: "Cultural, Mental Wellbeing & Creative Wing",
    sourceLabel: "Constitution Art. 4.04D",
    status: "Student Life",
    focus: "Student mental resilience, psychological counseling sessions, cultural recitations, and transition support.",
    highlights: ["Mindscape w/ Asshash Health (Dec 2026)", "Adapting & Wellbeing Sessions", "Cultural Poetry Gatherings"],
  },
  {
    code: "W.06",
    name: "Foreign Affairs & Corporate Relations",
    sourceLabel: "Constitution Art. 4.04E & PR Portfolio",
    status: "External Reach",
    focus: "Cross-club alliances, global higher-study fairs, corporate recruitment drives, and alumni mentorship.",
    highlights: ["Industry-Academia Conference 2026", "World Study Opportunities Fair", "PRAN-RFL, Dabur & Urmi Sessions"],
  },
];

export const CLUB_HISTORY_MILESTONES: MilestoneItem[] = [
  {
    id: "hist-2017",
    date: "April 19, 2017",
    tag: "Founding Day",
    title: "Originated as Entrepreneurship Club",
    description:
      "Initiated by student pioneers alongside Founding Adviser Md. Imran Hossain. Its inaugural Entrepreneurial Talk gathered 160+ participants.",
  },
  {
    id: "hist-2017-ysse",
    date: "September 23, 2017",
    tag: "First Alliance",
    title: "Strategic Training Partnership with YSSE",
    description:
      "Signed its earliest external collaboration agreement with Youth School for Social Entrepreneurs (YSSE) to run training and entrepreneurship courses.",
  },
  {
    id: "hist-2021",
    date: "2021 — 2024",
    tag: "Expansion",
    title: "Reorganized as Career Club Across Disciplines",
    description:
      "Expanded into a multidisciplinary Career Club—launching Reformer 1.0 Business Case Competition, Multi-Destination Education Fair 2023, and corporate sessions.",
  },
  {
    id: "hist-2025",
    date: "2025 — 2026",
    tag: "GSTU Career Club",
    title: "Unified as GSTU Career Club & Delivered 31+ Programs",
    description:
      "Unified branding under GSTU Career Club and executed 31+ flagship workshops, Entrepreneur Fair 2026, Presentation Competitions, and Industry-Academia dialogues.",
  },
  {
    id: "hist-2027",
    date: "Dec 2026 — Dec 2027",
    tag: "Future Roadmap",
    title: "6-Pillar Strategic Pipeline & Career Expo",
    description:
      "Executing a 13-program calendar spanning Annual Career Expo, Applied AI Literacy, National Case Competition, IELTS & BCS Prep, and Research Clinics.",
  },
];
