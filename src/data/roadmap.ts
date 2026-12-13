export interface StrategicPillar {
  code: string;
  name: string;
  summary: string;
  initiatives: { title: string; format: string; objective: string }[];
}

export interface RoadmapMilestone {
  id: string;
  date: string;
  pillar: string;
  title: string;
  format: string;
  description: string;
}

export const STRATEGIC_PILLARS: StrategicPillar[] = [
  {
    code: "P.01",
    name: "Flagship Competitions & Experiential Learning",
    summary: "High-stakes inter-university contests testing public speaking, financial analysis, and rapid prototyping.",
    initiatives: [
      {
        title: "Inter-University Presentation Championship",
        format: "Multi-round public speaking & visual storytelling competition",
        objective: "Advance persuasive delivery, slide architecture, and audience command.",
      },
      {
        title: "National Business Case Competition",
        format: "Real-world corporate problem-solving with industry jury",
        objective: "Cultivate analytical thinking, financial modeling, and boardroom pitching.",
      },
      {
        title: "Innovation & Entrepreneurship Hackathon",
        format: "24-hour business ideation & venture prototyping challenge",
        objective: "Build cross-faculty collaboration and startup validation.",
      },
    ],
  },
  {
    code: "P.02",
    name: "Career Readiness & Talent Development",
    summary: "Hands-on clinics translating academic knowledge into ATS-ready resumes, workplace polish, and AI fluency.",
    initiatives: [
      {
        title: "Resume Building, LinkedIn & 1-on-1 Feedback Clinics",
        format: "Interactive HR-reviewed workshops & feedback stations",
        objective: "Optimize student digital profiles and create recruiter-ready CVs.",
      },
      {
        title: "Corporate Grooming & Industry Awareness Bootcamp",
        format: "Seminar series on executive etiquette and workplace culture",
        objective: "Bridge the transition from campus life to modern corporate standards.",
      },
      {
        title: "Applied AI & Digital Literacy for Professionals",
        format: "Practical workshop on intermediate AI workflows & automation",
        objective: "Equip graduates with emerging technological leverage.",
      },
    ],
  },
  {
    code: "P.03",
    name: "Corporate Networking & Recruitment",
    summary: "Direct talent bridges linking graduating cohorts with multinational employers and accomplished GSTU alumni.",
    initiatives: [
      {
        title: "Annual Campus Job Fair & Career Expo",
        format: "Multi-company recruitment drive with top employers",
        objective: "Provide on-campus full-time interviews, internships, and HR networking.",
      },
      {
        title: "Corporate Alumni Mentorship & Panel Series",
        format: "Fireside chats & structured speed-networking",
        objective: "Connect students with sector-leading GSTU graduates.",
      },
    ],
  },
  {
    code: "P.04",
    name: "Public Sector & Civil Service Preparation",
    summary: "Structured academic coaching and full-length mock testing for national administrative and banking careers.",
    initiatives: [
      {
        title: "Public Sector Career Seminar & Mock Examination Drive",
        format: "Examination structure briefings & diagnostic mock tests",
        objective: "Demystify public leadership pathways and merit competition.",
      },
      {
        title: "Comprehensive BCS & Banking Exam Preparation Program",
        format: "Subject-wise crash courses & timed mock examinations",
        objective: "Systematically elevate success rates across BCS & Bangladesh Bank cadres.",
      },
    ],
  },
  {
    code: "P.05",
    name: "Higher Studies & Global Pathways",
    summary: "Empowering international Master’s, PhD, and scholarship applicants with tested English proficiency & SOP mastery.",
    initiatives: [
      {
        title: "Study Abroad Planning & Higher Education Summit",
        format: "University showcase, scholarship strategy & SOP clinics",
        objective: "Support funded graduate placements across North America, Europe & Asia-Pacific.",
      },
      {
        title: "Foundation & Intensive IELTS Preparation Course",
        format: "Classroom preparation across Listening, Reading, Writing & Speaking",
        objective: "Meet international university admissions & language benchmarks.",
      },
    ],
  },
  {
    code: "P.06",
    name: "Research & Academic Networking",
    summary: "Advancing undergraduate and graduate publication culture across academic disciplines.",
    initiatives: [
      {
        title: "Departmental Research Workshops & Academic Networking",
        format: "Research methodology clinics, journal guides & faculty roundtables",
        objective: "Strengthen scientific inquiry and peer-reviewed student publications.",
      },
    ],
  },
];

// Chronological Dec 2026 – Dec 2027 Timeline for Scroll-Animated Roadmap
export const ROADMAP_TIMELINE: RoadmapMilestone[] = [
  { id: "rm-dec26", date: "December 2026", pillar: "Pillar 3 · Recruitment", title: "Annual Campus Job Fair & Career Expo", format: "Multi-company recruitment drive", description: "Flagship hiring, internship placements, and direct corporate interviews organized by GSTU Career Club." },
  { id: "rm-jan27", date: "January 2027", pillar: "Pillar 2 · Readiness", title: "Resume Building, LinkedIn & 1-on-1 Feedback Clinics", format: "Interactive HR review stations", description: "Personalized HR review stations polishing ATS resumes and LinkedIn authority." },
  { id: "rm-feb27", date: "February 2027", pillar: "Pillar 1 · Competitions", title: "Inter-University Presentation Championship", format: "Multi-round public speaking contest", description: "High-caliber visual storytelling and public persuasion battle across visiting universities." },
  { id: "rm-mar27", date: "March 2027", pillar: "Pillar 2 · Readiness", title: "Corporate Grooming & Industry Awareness Bootcamp", format: "Executive etiquette seminar series", description: "Practical training in workplace communication, executive presence, and industry culture." },
  { id: "rm-apr27", date: "April 2027", pillar: "Pillar 1 · Competitions", title: "National Business Case Competition", format: "Corporate case solving challenge", description: "Strategic problem solving, financial modeling, and competitive case defense." },
  { id: "rm-may27", date: "May 2027", pillar: "Pillar 2 · Readiness", title: "Applied AI & Digital Literacy for Professionals", format: "Hands-on AI workflow workshop", description: "Modern AI productivity systems, prompt engineering, and workplace automation skills." },
  { id: "rm-jun27", date: "June 2027", pillar: "Pillar 1 · Competitions", title: "Innovation & Entrepreneurship Hackathon", format: "24-hour venture prototyping challenge", description: "Interdisciplinary concept building and startup pitching before industry judges." },
  { id: "rm-jul27", date: "July 2027", pillar: "Pillar 3 · Recruitment", title: "Corporate Alumni Mentorship & Panel Series", format: "Fireside chats & speed-networking", description: "Sector-specific mentorship connecting current GSTU students with accomplished alumni." },
  { id: "rm-aug27", date: "August 2027", pillar: "Pillar 5 · Global Pathways", title: "Study Abroad Planning & Higher Education Summit", format: "Global university & SOP showcase", description: "Targeted scholarship guidance and international admissions roadmaps for MS & PhD seekers." },
  { id: "rm-sep27", date: "September 2027", pillar: "Pillar 4 · Public Sector", title: "Public Sector Career Seminar & Mock Exam Drive", format: "Civil service briefing & mock test", description: "Exam readiness diagnostics and public service leadership orientation." },
  { id: "rm-oct27", date: "October 2027", pillar: "Pillar 5 · Global Pathways", title: "Foundation & Intensive IELTS Preparation Course", format: "Classroom module preparation", description: "Structured 4-module language preparation for international degrees & careers." },
  { id: "rm-nov27", date: "November 2027", pillar: "Pillar 4 · Public Sector", title: "Comprehensive BCS & Banking Exam Preparation", format: "Crash courses & full mock exams", description: "Intensive preparatory tracks for Bangladesh Civil Service & national banking exams." },
  { id: "rm-dec27", date: "December 2027", pillar: "Pillar 6 · Academia", title: "Departmental Research Workshops & Roundtables", format: "Faculty-aligned publication clinics", description: "Mentored academic research output and peer-reviewed journal readiness across departments." },
];
