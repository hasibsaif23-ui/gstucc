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
    "GSTU Career Club is a student-led, non-profit community helping university students build real-world skills, confidence, and career direction. Through workshops, competitions, mentoring, and industry sessions both on campus and online, we connect students with alumni, recruiters, researchers, and entrepreneurs.",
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
    "Gopalganj Science & Technology University (GSTU) is a growing public university in Bangladesh focused on modern education, applied research, and innovation across science, engineering, business, humanities, and social sciences.",
    "Founded in 2011 on a green 55-acre campus in Gobra, Gopalganj, the university was officially renamed Gopalganj Science & Technology University (GSTU) in January 2025. Today it offers undergraduate and postgraduate degrees (including M.Sc., M.Phil., and Ph.D. programs) across 8 faculties and 33 departments.",
    "Home to the Ekushee February Library Center, modern labs, academic buildings, and residential halls, GSTU lives by its motto “Learn, Think, Innovate” to prepare graduates who contribute meaningfully at home and abroad.",
  ],
};

// Mandatory figures specified by Section 10 of project requirements
export const MANDATORY_STATS: StatMetric[] = [
  {
    id: "members",
    code: "01 · COMMUNITY",
    label: "Total Members",
    value: "5,000+",
    numericTarget: 5000,
    suffix: "+",
    caption: "Students across departments growing through skill clinics, bootcamps, and peer mentoring.",
  },
  {
    id: "alumni",
    code: "02 · NETWORK",
    label: "Total Alumni",
    value: "3,000+",
    numericTarget: 3000,
    suffix: "+",
    caption: "Former club members working in leading companies, banks, civil service, and universities worldwide.",
  },
  {
    id: "events",
    code: "03 · PROGRAMS",
    label: "Total Events",
    value: "500+",
    numericTarget: 500,
    suffix: "+",
    caption: "Workshops, competitions, corporate talks, career fairs, and student summits since 2017.",
  },
  {
    id: "collaborations",
    code: "04 · ALLIANCES",
    label: "Collaborations",
    value: "50+",
    numericTarget: 50,
    suffix: "+",
    caption: "Companies, training institutes, and university clubs partnering on student opportunities.",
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
  "Build practical career awareness and job readiness from the first year onward.",
  "Sharpen professional, technical, analytical, and interpersonal skills students actually use at work.",
  "Connect students directly with corporate leaders, partner organizations, alumni, and researchers.",
  "Encourage student leadership, entrepreneurship, creative problem-solving, and initiative.",
  "Host career fairs and industry dialogues that turn classroom learning into real opportunities.",
  "Run hands-on seminars, workshops, competitions, and CV/interview clinics throughout the year.",
  "Nurture undergraduate research, academic writing, parliamentary debate, and confident public speaking.",
  "Guide students toward internships, graduate roles, and international scholarships.",
  "Maintain an ethical, non-political, inclusive, and accountable student community.",
];

export const CLUB_WINGS: WingInfo[] = [
  {
    code: "W.01",
    name: "School of Entrepreneurship Development",
    sourceLabel: "Constitution Art. 4.04A · Flagship School",
    status: "Active Wing",
    focus: "Startup ideas, pitch coaching, business case solving, and campus entrepreneurship fairs.",
    highlights: ["GSTU Entrepreneurship Fair 2026", "Future Founder Challenge", "Reformer 1.0 Business Case"],
  },
  {
    code: "W.02",
    name: "School of Spoken English & Communication",
    sourceLabel: "Constitution Art. 4.04B · Flagship School",
    status: "Active Weekly",
    focus: "Outdoor campus practice circles, weekly online speaking sessions, and IELTS preparation.",
    highlights: ["Weekly Spoken English Sessions", "Communication Dev Programme 3.0", "FT IELTS Lab Partner"],
  },
  {
    code: "W.03",
    name: "School of Research & Publications",
    sourceLabel: "Flagship School · R&D Wing",
    status: "Academic Focus",
    focus: "Helping students learn research methods, write strong papers, publish in journals, and plan PhD paths.",
    highlights: ["Write to Publish with Swinburne PhD Scholar", "The Road to UK Academia", "Methodology Roundtables"],
  },
  {
    code: "W.04",
    name: "Debating & Public Speaking Wing",
    sourceLabel: "Constitution Art. 4.04C",
    status: "Active Wing",
    focus: "Parliamentary debate training, structured argumentation, stage confidence, and presentation contests.",
    highlights: ["Parliamentary Debate Series (Dec 2026)", "Freshers’ Presentation Competition 2.0 & 3.0", "Mother Language Speech Contest"],
  },
  {
    code: "W.05",
    name: "Cultural, Mental Wellbeing & Creative Wing",
    sourceLabel: "Constitution Art. 4.04D",
    status: "Student Life",
    focus: "Supporting student mental health, campus adjustment, creative expression, and peer community.",
    highlights: ["Mindscape w/ Asshash Health (Dec 2026)", "Adapting & Wellbeing Sessions", "Cultural Poetry Gatherings"],
  },
  {
    code: "W.06",
    name: "Foreign Affairs & Corporate Relations",
    sourceLabel: "Constitution Art. 4.04E · External Relations",
    status: "External Reach",
    focus: "Building inter-university club ties, study-abroad fairs, hiring sessions, and alumni mentoring.",
    highlights: ["Industry-Academia Conference 2026", "World Study Opportunities Fair", "PRAN-RFL, Dabur & Urmi Sessions"],
  },
];

export const CLUB_HISTORY_MILESTONES: MilestoneItem[] = [
  {
    id: "hist-2017",
    date: "April 19, 2017",
    tag: "Founding Day",
    title: "Started as the Entrepreneurship Club",
    description:
      "Launched by student founders with Founding Adviser Md. Imran Hossain. Its very first Entrepreneurial Talk drew more than 160 students.",
  },
  {
    id: "hist-2017-ysse",
    date: "September 23, 2017",
    tag: "First Partnership",
    title: "First Training Partnership with YSSE",
    description:
      "Signed our first external collaboration with Youth School for Social Entrepreneurs (YSSE) to bring hands-on entrepreneurship courses to campus.",
  },
  {
    id: "hist-2021",
    date: "2021 — 2024",
    tag: "Growth Era",
    title: "Expanded into a Campus-Wide Career Club",
    description:
      "Grew beyond entrepreneurship to serve students of every department, hosting Reformer 1.0 Business Case Competition, Multi-Destination Education Fair 2023, and regular corporate talks.",
  },
  {
    id: "hist-2025",
    date: "2025 — 2026",
    tag: "GSTU Career Club",
    title: "United as GSTU Career Club with 31+ Programs",
    description:
      "Adopted the GSTU Career Club name and delivered 31+ documented workshops and events, including Entrepreneurship Fair 2026, Presentation Competitions, and Industry-Academia dialogues.",
  },
  {
    id: "hist-2027",
    date: "Dec 2026 — Dec 2027",
    tag: "Looking Ahead",
    title: "13-Month Career Roadmap & Annual Expo",
    description:
      "Rolling out 13 monthly initiatives covering the Annual Campus Job Fair, Applied AI workshops, National Business Case Competition, IELTS & BCS prep, and departmental research clinics.",
  },
];
