export interface ConstitutionArticle {
  number: string;
  title: string;
  summary: string;
  clauses: { heading: string; text: string }[];
}

export const CONSTITUTION_ARTICLES: ConstitutionArticle[] = [
  {
    number: "Preamble & Art. 1",
    title: "Name, Status & Fundamental Principles",
    summary: "Establishes GSTU Career Club (GSTUCC) as a non-profit, non-political student-centered organization.",
    clauses: [
      {
        heading: "1.01–1.02 Name & Organizational Status",
        text: "Officially named GSTU Career Club, abbreviated as GSTUCC, operating strictly as a non-profit and non-political organization dedicated to career development, leadership, communication, creativity, research, and entrepreneurship.",
      },
      {
        heading: "1.03 Eight Fundamental Principles",
        text: "Integrity, Transparency, Accountability, Teamwork, Respect, Equal Opportunity, Professionalism, and Inclusivity.",
      },
    ],
  },
  {
    number: "Art. 2",
    title: "History, Vision, Mission & Tagline",
    summary: "Documents the April 19, 2017 founding, founding pioneers, and core mission objectives.",
    clauses: [
      {
        heading: "2.01 Historical Lineage",
        text: "Originated on April 19, 2017 as an entrepreneurship initiative with Founding Adviser Md. Imran Hossain and inaugural Entrepreneurial Talk (160+ participants), evolving into Career Club to serve broader career readiness across disciplines.",
      },
      {
        heading: "2.02–2.04 Vision & Tagline",
        text: "Tagline: 'Join & Grow with Us.' Vision: Develop skilled, confident, ethical, and career-ready graduates capable of contributing effectively to Bangladesh’s socio-economic development.",
      },
    ],
  },
  {
    number: "Art. 3",
    title: "Membership Categories, Rights & Conduct",
    summary: "Open equal-opportunity admission through formal screening across four membership tiers.",
    clauses: [
      {
        heading: "3.01–3.03 Eligibility & Equal Opportunity",
        text: "Membership is open through a fair recruitment process covering application, screening, interview/viva, and orientation—without discrimination of gender, religion, ethnicity, or background.",
      },
      {
        heading: "3.04 Categories",
        text: "General Members, Executive Members, Executive Board Members, and Alumni Members.",
      },
      {
        heading: "3.05–3.07 Rights, Responsibilities & Resignation",
        text: "Members enjoy full rights to participate in workshops, attend general meetings, express views respectfully, and run for leadership while safeguarding club integrity and assets.",
      },
    ],
  },
  {
    number: "Art. 4 & 5",
    title: "Governing Structure, Specialized Wings & Officers",
    summary: "Defines Executive Committee portfolios, Specialized Wings, and constitutional duties.",
    clauses: [
      {
        heading: "4.01–4.02 Executive Committee",
        text: "Led by President, Vice-President(s), General Secretary, Organizing, HR, Finance, PR, Branding & Marketing, Content Creation, Research & Development, IT, Photography, and Executive Members.",
      },
      {
        heading: "4.04–4.05 Specialized Wings",
        text: "Authorized Wings include Innovation Hub, Spoken English & Communication Wing, Debating & Public Speaking Wing, Cultural & Creative Affairs Wing, and Foreign Affairs, each reporting structured plans and post-event evaluations.",
      },
    ],
  },
  {
    number: "Art. 6–8",
    title: "Advisory Council, Alumni Body, Tenure & Quorum",
    summary: "Guidance from the Advisory Council, Alumni Board (max 10), 1-year tenure, and majority quorum.",
    clauses: [
      {
        heading: "6.01–6.04 Advisory & Alumni Oversight",
        text: "Advisory Council provides institutional mentorship and oversight; former eligible executives join the Alumni Body, supported by an Alumni Board advancing career networking.",
      },
      {
        heading: "7.01–7.03 Tenure & Two-Week Handover",
        text: "Committees normally serve one academic year and transfer all official documents, bank credentials, digital platforms, and equipment within two weeks of incoming induction.",
      },
      {
        heading: "8.01–8.06 Meetings & Majority Voting",
        text: "Quorum is 50% of active members for General Meetings and 50% of serving members for Executive Committee sessions; decisions pass by simple majority with no proxy voting.",
      },
    ],
  },
  {
    number: "Art. 9–13",
    title: "Financial Management, Digital Assets & Code of Conduct",
    summary: "Dual-signatory banking accountability, anti-harassment code, and 2/3 constitutional amendment threshold.",
    clauses: [
      {
        heading: "9.01–9.07 Financial Accountability",
        text: "Official club bank account with dual authorized signatories (preferably President & Finance Secretary), full voucher tracking, audited reports, and zero tolerance for fund misuse.",
      },
      {
        heading: "10.01–10.04 Club Property & Representation",
        text: "Official email accounts, websites, social handles, and photographic archives remain Club property. External representation requires prior Club authorization.",
      },
      {
        heading: "11.01–11.02 Prohibited Conduct",
        text: "Zero tolerance for harassment, bullying, violence, discrimination, financial misconduct, unauthorized political activity in the Club’s name, or damage to Club property.",
      },
      {
        heading: "12–13 Amendments",
        text: "Constitutional amendments require a two-thirds (2/3) majority vote of eligible voting members, subject to approval by founding alumni members, the serving executive committee, and club advisors.",
      },
    ],
  },
];
