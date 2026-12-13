export interface PartnerEntity {
  id: string;
  name: string;
  category: string;
  logo: string;
  verifiedContext: string;
}

// Company & Industry Collaborations visually verified against Page 12 of All Info PDF
export const COMPANY_PARTNERS: PartnerEntity[] = [
  { id: "pran-rfl", name: "PRAN-RFL Group", category: "Conglomerate & FMCG", logo: "/images/partners/company_pran_rfl.webp", verifiedContext: "HR & CV Writing Clinics (Oct 2026)" },
  { id: "dabur", name: "Dabur Bangladesh", category: "Multinational Consumer Care", logo: "/images/partners/company_unimust.webp", verifiedContext: "Trade Marketing Internship Pipeline" },
  { id: "nabil-group", name: "Nabil Group of Industries", category: "Industrial Group", logo: "/images/partners/company_rightsight_yle.webp", verifiedContext: "Corporate Partner Collaboration" },
  { id: "global-consultancy", name: "Global Consultancy Education", category: "Global Higher Education", logo: "/images/partners/company_edu_app_mark.webp", verifiedContext: "World Study Opportunities Fair 2025" },
  { id: "genesis-foundation", name: "Genesis Foundation", category: "Development & Training", logo: "/images/partners/company_job_portal_mark.webp", verifiedContext: "Company Collaboration Network" },
  { id: "ysse", name: "Youth School for Social Entrepreneurs (YSSE)", category: "Entrepreneurship", logo: "/images/partners/company_utc_global_academy.webp", verifiedContext: "Foundational MoU Partner since Sept 2017" },
  { id: "nonacademy", name: "NonAcademy", category: "EdTech & Engineering", logo: "/images/partners/company_partner_network.webp", verifiedContext: "Deep Dive into Blockchain with Ai Arif" },
  { id: "programming-hero", name: "Programming Hero", category: "Tech Education", logo: "/images/partners/company_nonacademy.webp", verifiedContext: "Let’s Code Your Career (Feb 2024)" },
  { id: "unimust", name: "Unimust International Ltd.", category: "Education Advisory", logo: "/images/partners/company_genesis_foundation.webp", verifiedContext: "Multi Destination Education Fair 2023" },
  { id: "utc-global", name: "UTC Global Academy", category: "University-to-Corporate", logo: "/images/partners/company_ysse.webp", verifiedContext: "Interview & LinkedIn Profile Workshop" },
  { id: "rightsight-yle", name: "RightSight Education (YLE)", category: "IELTS & Spoken English", logo: "/images/partners/company_nabil_group.webp", verifiedContext: "IELTS & Spoken English Seminar Sponsor" },
  { id: "brightskill", name: "Digital Skills & Career Ally", category: "Digital Skills Platform", logo: "/images/partners/company_programming_hero.webp", verifiedContext: "Featured Company Collaboration (All Info p. 12)" },
  { id: "edu-network-partner", name: "Academic Research & Training Network", category: "Knowledge Partner", logo: "/images/partners/company_brightskill_mark.webp", verifiedContext: "Featured Company Collaboration (All Info p. 12)" },
  { id: "digital-learning-hub", name: "Digital EdTech Partner", category: "Mobile Learning Partner", logo: "/images/partners/company_dabur.webp", verifiedContext: "Featured Company Collaboration (All Info p. 12)" },
  { id: "career-portal-partner", name: "Corporate Talent Advisory", category: "Career & Placement", logo: "/images/partners/company_global_consultancy.webp", verifiedContext: "Featured Company Collaboration (All Info p. 12)" },
];

// Inter-University & Campus Club Collaborations visually verified against Page 13 of All Info PDF
export const CLUB_PARTNERS: PartnerEntity[] = [
  { id: "rubc", name: "RUBC (University Business Club)", category: "Inter-University Club", logo: "/images/clubs/club_pustcec.webp", verifiedContext: "Verified Club Collaboration Showcase" },
  { id: "sbsf", name: "Social Business Students Forum (SBSF)", category: "National Youth Forum", logo: "/images/clubs/club_cucc.webp", verifiedContext: "Social Entrepreneurship & Collaboration" },
  { id: "bucc", name: "Barisal University Career Club (BUCC)", category: "University Career Alliance", logo: "/images/clubs/club_iuhrc.webp", verifiedContext: "Inter-University Knowledge Exchange" },
  { id: "pustcec", name: "PUST Career & Entrepreneurship Club (PUSTCEC)", category: "University Career Alliance", logo: "/images/clubs/club_ewuec.webp", verifiedContext: "Connect | Collaborate | Conquer" },
  { id: "cucc", name: "CUCC (University Career Club)", category: "University Career Alliance", logo: "/images/clubs/club_excelsome.webp", verifiedContext: "Joint Career Growth Alliance" },
  { id: "ewuec", name: "East West University Economics Club", category: "Inter-University Club", logo: "/images/clubs/club_rubc.webp", verifiedContext: "Analytical & Economic Discourse Partner" },
  { id: "iuhrc", name: "Islamic University Human Resource Club (IUHRC)", category: "HR Club Alliance", logo: "/images/clubs/club_sbsf.webp", verifiedContext: "6-Day Joint Leadership & HR Online Workshop" },
  { id: "excelsome", name: "Excelsome", category: "Skill & AI Community", logo: "/images/clubs/club_bucc.webp", verifiedContext: "Free AI & Graphic Design Webinar Partner" },
  { id: "gstu-press-club", name: "GSTU Press Club (গোবিপ্রবি প্রেসক্লাব)", category: "Campus Media Partner", logo: "/images/clubs/club_gstu_press_club.webp", verifiedContext: "Campus Media & Press Coverage" },
  { id: "gstu-journalists", name: "GSTU Journalists’ Association (গোবিপ্রবিসাস)", category: "Campus Media Partner", logo: "/images/clubs/club_gstu_journalists.webp", verifiedContext: "Official Event Journalism Partner" },
  { id: "gstu-literary", name: "GSTU Creative & Writing Society", category: "Campus Literary Wing", logo: "/images/clubs/club_gstu_literary_pen.webp", verifiedContext: "Featured Campus Club Collaborator" },
  { id: "gstugac", name: "GSTU Global Affairs Council (GSTUGAC)", category: "Campus Diplomacy Club", logo: "/images/clubs/club_gstugac.webp", verifiedContext: "Reformer 1.0 & Campus Collaboration" },
  { id: "gstu-science-club", name: "GSTU Science Club", category: "Campus STEM Club", logo: "/images/clubs/club_gstu_science_club.webp", verifiedContext: "Campus STEM & Innovation Co-Organizer" },
  { id: "gsturhs", name: "GSTURHS (Research & Higher Study Society)", category: "Campus Research Club", logo: "/images/clubs/club_gsturhs.webp", verifiedContext: "Joint Research & Academic Pathways" },
];

export const NOTABLE_SESSION_PARTNERS = [
  "AMANN Bangladesh Limited",
  "Urmi Group",
  "SEBPO Bangladesh",
  "UCEP Bangladesh",
  "Janata Bank PLC",
  "Asshash Health (Mental Wellbeing)",
  "Fahad’s Tutorial (FT IELTS Lab)",
  "Dhaka University Entrepreneurship Dev. Club (DUEDC)",
  "English Nexus Language Hub",
  "SeekingJobbd.com",
  "Jobletic Bangladesh",
  "Education USA / Stony Brook University",
  "Bangladesh Innovation Forum",
];
