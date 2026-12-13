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
    name: "Flagship Competitions & Applied Learning",
    summary: "Inter-university contests that sharpen public speaking, business analysis, and hands-on prototyping.",
    initiatives: [
      {
        title: "Inter-University Presentation Championship",
        format: "Multi-round public speaking & slide storytelling contest",
        objective: "Build persuasive delivery, clear visual slides, and confidence on stage.",
      },
      {
        title: "National Business Case Competition",
        format: "Real business challenges judged by industry professionals",
        objective: "Develop structured problem-solving, financial reasoning, and boardroom pitching.",
      },
      {
        title: "Innovation & Entrepreneurship Hackathon",
        format: "24-hour startup ideation & prototyping challenge",
        objective: "Bring students across departments together to validate real venture ideas.",
      },
    ],
  },
  {
    code: "P.02",
    name: "Career Readiness & Skill Clinics",
    summary: "Practical workshops that turn academic knowledge into recruiter-ready CVs, workplace polish, and everyday AI fluency.",
    initiatives: [
      {
        title: "Resume Building, LinkedIn & 1-on-1 Feedback Clinics",
        format: "HR-reviewed workshops & personal feedback stations",
        objective: "Polish student CVs for applicant tracking systems and build stronger LinkedIn profiles.",
      },
      {
        title: "Corporate Grooming & Industry Awareness Bootcamp",
        format: "Seminar series on workplace communication and etiquette",
        objective: "Help graduating students move smoothly from campus classrooms to professional teams.",
      },
      {
        title: "Applied AI & Digital Literacy for Professionals",
        format: "Hands-on workshop on practical AI tools & workflows",
        objective: "Teach students how to use modern AI responsibly for research, writing, and productivity.",
      },
    ],
  },
  {
    code: "P.03",
    name: "Corporate Networking & Hiring",
    summary: "Direct touchpoints connecting students with national employers and GSTU alumni across industries.",
    initiatives: [
      {
        title: "Annual Campus Job Fair & Career Expo",
        format: "Multi-company campus hiring & internship drive",
        objective: "Bring full-time interviews, internship openings, and HR networking directly to campus.",
      },
      {
        title: "Corporate Alumni Mentorship & Panel Series",
        format: "Candid fireside chats & small-group networking",
        objective: "Pair current students with GSTU graduates leading teams across major sectors.",
      },
    ],
  },
  {
    code: "P.04",
    name: "Public Sector & Civil Service Prep",
    summary: "Focused exam briefings and full-length mock tests for students preparing for BCS and banking careers.",
    initiatives: [
      {
        title: "Public Sector Career Seminar & Mock Examination Drive",
        format: "Exam strategy briefings & diagnostic mock tests",
        objective: "Clarify exam formats, study strategy, and public service career paths.",
      },
      {
        title: "Comprehensive BCS & Banking Exam Preparation Program",
        format: "Subject-wise crash courses & timed mock exams",
        objective: "Give candidates disciplined practice for BCS and Bangladesh Bank examinations.",
      },
    ],
  },
  {
    code: "P.05",
    name: "Higher Studies & Global Pathways",
    summary: "Helping Master’s, PhD, and scholarship applicants build stronger IELTS scores, SOPs, and funding applications.",
    initiatives: [
      {
        title: "Study Abroad Planning & Higher Education Summit",
        format: "University showcase, scholarship sessions & SOP reviews",
        objective: "Guide students toward funded graduate programs in North America, Europe, and Asia-Pacific.",
      },
      {
        title: "Foundation & Intensive IELTS Preparation Course",
        format: "Structured training across Listening, Reading, Writing & Speaking",
        objective: "Prepare students to meet international admission and scholarship band scores.",
      },
    ],
  },
  {
    code: "P.06",
    name: "Research & Academic Networking",
    summary: "Growing an active undergraduate and graduate research culture across GSTU departments.",
    initiatives: [
      {
        title: "Departmental Research Workshops & Academic Networking",
        format: "Methodology clinics, journal publishing guides & faculty roundtables",
        objective: "Support students from first research proposal to peer-reviewed publication.",
      },
    ],
  },
];

// Chronological Dec 2026 – Dec 2027 Timeline for Scroll-Animated Roadmap
export const ROADMAP_TIMELINE: RoadmapMilestone[] = [
  { id: "rm-dec26", date: "December 2026", pillar: "Pillar 3 · Recruitment", title: "Annual Campus Job Fair & Career Expo", format: "Multi-company recruitment drive", description: "On-campus hiring, internship placements, and face-to-face corporate interviews hosted by GSTU Career Club." },
  { id: "rm-jan27", date: "January 2027", pillar: "Pillar 2 · Readiness", title: "Resume Building, LinkedIn & 1-on-1 Feedback Clinics", format: "Interactive HR review stations", description: "One-on-one CV reviews and LinkedIn makeovers guided by practicing HR professionals." },
  { id: "rm-feb27", date: "February 2027", pillar: "Pillar 1 · Competitions", title: "Inter-University Presentation Championship", format: "Multi-round public speaking contest", description: "Students from visiting universities compete in slide design, storytelling, and persuasive stage delivery." },
  { id: "rm-mar27", date: "March 2027", pillar: "Pillar 2 · Readiness", title: "Corporate Grooming & Industry Awareness Bootcamp", format: "Workplace etiquette seminar series", description: "Practical sessions covering professional communication, interview presence, and team culture." },
  { id: "rm-apr27", date: "April 2027", pillar: "Pillar 1 · Competitions", title: "National Business Case Competition", format: "Corporate case solving challenge", description: "Teams dissect live industry cases, build financial arguments, and defend their solutions before judges." },
  { id: "rm-may27", date: "May 2027", pillar: "Pillar 2 · Readiness", title: "Applied AI & Digital Literacy for Professionals", format: "Hands-on AI workflow workshop", description: "Everyday AI workflows, smart prompting, and practical digital tools for studies and early careers." },
  { id: "rm-jun27", date: "June 2027", pillar: "Pillar 1 · Competitions", title: "Innovation & Entrepreneurship Hackathon", format: "24-hour venture prototyping challenge", description: "Cross-department teams turn fresh ideas into working prototypes and pitch them to founders." },
  { id: "rm-jul27", date: "July 2027", pillar: "Pillar 3 · Recruitment", title: "Corporate Alumni Mentorship & Panel Series", format: "Fireside chats & small-group networking", description: "Candid career conversations linking GSTU students with alumni working across key industries." },
  { id: "rm-aug27", date: "August 2027", pillar: "Pillar 5 · Global Pathways", title: "Study Abroad Planning & Higher Education Summit", format: "Global university & SOP showcase", description: "Clear advice on scholarships, supervisor outreach, and Master's/PhD applications abroad." },
  { id: "rm-sep27", date: "September 2027", pillar: "Pillar 4 · Public Sector", title: "Public Sector Career Seminar & Mock Exam Drive", format: "Civil service briefing & mock test", description: "Diagnostic mock tests and practical preparation advice for aspiring public sector officers." },
  { id: "rm-oct27", date: "October 2027", pillar: "Pillar 5 · Global Pathways", title: "Foundation & Intensive IELTS Preparation Course", format: "Four-module classroom training", description: "Step-by-step practice across Listening, Reading, Writing, and Speaking for study abroad goals." },
  { id: "rm-nov27", date: "November 2027", pillar: "Pillar 4 · Public Sector", title: "Comprehensive BCS & Banking Exam Preparation", format: "Crash courses & full mock exams", description: "Focused subject sessions and timed mock tests tailored for BCS and national bank recruitment." },
  { id: "rm-dec27", date: "December 2027", pillar: "Pillar 6 · Academia", title: "Departmental Research Workshops & Roundtables", format: "Faculty-led publication clinics", description: "Hands-on guidance to help students write, refine, and submit research papers with faculty mentors." },
];
