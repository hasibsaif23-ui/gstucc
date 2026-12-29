import type { CommitteeRecord, DirectoryMember } from "@/lib/cmsTypes";
import { ADVISORY_COUNCIL, EXECUTIVE_COMMITTEE_2025_26, FOUNDING_BODY } from "@/data/committee";

export const DEFAULT_COMMITTEES: CommitteeRecord[] = [
  {
    id: "ec-2025-26",
    title: "Executive Committee 2025–26",
    term: "2025–26",
    announcedDate: "2025–26 Charter Roster",
    isCurrent: true,
    padImageUrl: "",
    description:
      "Current Executive Board, Secretariat, Wing Directors, and Executive Members leading GSTU Career Club into the 2026–27 strategic cycle.",
    sortOrder: 1,
  },
  {
    id: "ec-2024-25",
    title: "Executive Committee 2024–25",
    term: "2024–25",
    announcedDate: "March 8, 2025 & April 8, 2025",
    isCurrent: false,
    padImageUrl: "",
    description:
      "Executive panel announced on March 8, 2025 alongside the April 8 Executive Members batch, mid-term appointments, and the Alumnus Council.",
    sortOrder: 2,
  },
  {
    id: "ec-2023-24",
    title: "Executive Committee 2023–24",
    term: "2023–24",
    announcedDate: "January 19, 2024",
    isCurrent: false,
    padImageUrl: "",
    description:
      "Executive Committee announced at the Farewell & Reception Programme on January 19, 2024 under the former BSMRSTU Career Club banner.",
    sortOrder: 3,
  },
  {
    id: "ec-2022-23",
    title: "Executive Committee 2022–23",
    term: "2022–23",
    announcedDate: "December 31, 2022",
    isCurrent: false,
    padImageUrl: "",
    description:
      "Executive Committee announced on December 31, 2022 that achieved the YCI Top 15 Club Leadership Award nationwide and launched the Multi Destination Education Fair.",
    sortOrder: 4,
  },
  {
    id: "ec-2021-22",
    title: "Executive Board Committee 2021–22",
    term: "2021–22",
    announcedDate: "September 8, 2021",
    isCurrent: false,
    padImageUrl: "",
    description:
      "Executive Board announced on September 8, 2021 that led post-pandemic campus expansion, AGM 2021, and flagship competitions.",
    sortOrder: 5,
  },
  {
    id: "ec-2017-21",
    title: "Founding Body & 2020–21 Functional Teams",
    term: "2017–21",
    announcedDate: "April 19, 2017 – June 2021",
    isCurrent: false,
    padImageUrl: "",
    description:
      "Founding Adviser, Founders, Co-Founders (established April 19, 2017), and early 2020–21 HR & Creative functional team leaders.",
    sortOrder: 6,
  },
];

type RawRosterRow = [string, string, string?, string?, string?]; // [name, position, department?, session?, note?]

function buildRows(
  committeeId: string,
  committeeTerm: string,
  memberType: DirectoryMember["memberType"],
  rows: RawRosterRow[],
  startSort = 1
): DirectoryMember[] {
  return rows.map(([name, position, department = "", session = "", note = ""], idx) => ({
    id: `${committeeId}-${idx + 1}`,
    clubId: "",
    name,
    position,
    committeeId,
    committeeTerm,
    tier:
      /president|general secretary/i.test(position)
        ? "executive-board"
        : /director/i.test(position)
          ? "directors"
          : /secretary/i.test(position)
            ? "secretariat"
            : "executive-members",
    department,
    faculty: "",
    session,
    photoUrl: "",
    note,
    memberType,
    sortOrder: startSort + idx,
  }));
}

const EC_2024_25_ROWS: RawRosterRow[] = [
  ["Rohan Hassan Panna", "President", "Finance & Banking", "2019-20"],
  ["Fahmida Faiza Mitu", "Vice-President", "Marketing", "2021-22"],
  ["Hasibul Hasan", "General Secretary", "Marketing", "2020-21"],
  ["Abir Hasan Shawon", "Organizational Secretary", "AIS", "2022-23"],
  ["Md. Jubayer Khan", "Finance Secretary"],
  ["Tamzid Alom Bhuyan", "Finance Secretary (Appointed Aug 2025)"],
  ["Joti Adhikary", "Human Resource Secretary", "AIS", "2021-22"],
  ["Sajia Binte Noor Tishmi", "Assistant Human Resource Secretary", "Statistics", "2022-23"],
  ["Akram Hossain", "Research & Development Secretary", "EEE", "2021-22"],
  ["Sanjida Armin Meem", "Public Relation Secretary"],
  ["Shah Alif Ahmed", "Public Relation Secretary (Appointed Jul 2025)"],
  ["Fatema Akter Setu", "Assistant Public Relation Secretary"],
  ["Md. Rifat Islam", "Branding & Marketing Secretary", "FE", "2021-22"],
  ["Md Amio Hasan", "Content Creation Secretary", "Political Science", "2021-22"],
  ["S.M. Nur Alam", "Assistant Content Creation Secretary", "FE", "2022-23"],
  ["Md. Saifur Rahman", "IT Secretary", "FE", "2021-22"],
  ["Fariha Alam", "Director, School of Research & Publication"],
  ["Tahsina Binte Morshed Sauda", "Director, School of Spoken English", "Psychology", "2023-24"],
  ["Mst. Shukra Zaman", "Executive Member", "Political Science", "2023-24"],
  ["Mymuna Siddika Ashika", "Executive Member", "AIS", "2023-24"],
  ["Maharab Hassan Razin", "Executive Member", "THM", "2023-24"],
  ["Md Istique Hasin Ifran Ahmmed Avro", "Executive Member"],
  ["Mohona", "Executive Member"],
  ["Ayesha Rahman Diba", "Executive Member", "Psychology", "2023-24"],
  ["Mst. Samsun Nahar Toma", "Executive Member", "Psychology", "2022-23"],
  ["Munira Khondokar", "Executive Member", "CSE", "2023-24"],
  ["Tahsina Sarah", "Executive Member", "IR", "2023-24"],
  ["S. M. Azmal Mahmud", "Executive Member"],
  ["Banna Chakraborty", "Executive Member"],
  ["Kazi Ahmed Fayaz Hisham", "Executive Member"],
  ["MD Nasim Raian", "Executive Member"],
  ["Mst. Luna Parvin", "Executive Member"],
  ["Nayema Akhter", "Executive Member"],
  ["Nowrin Islam Dila", "Executive Member"],
  ["Nusrat Jahan", "Executive Member"],
  ["Shourov Saha", "Executive Member"],
  ["Samia Binta Halim", "Executive Member"],
  ["Rhidi Maesha", "Executive Member"],
  ["Abdullah Ar Rafi", "Executive Member"],
];

const EC_2023_24_ROWS: RawRosterRow[] = [
  ["Md. Asan Ullah", "President"],
  ["Ismatara Erina", "Vice-President"],
  ["Arpita Sen", "General Secretary"],
  ["Rohan Hassan Panna", "Organizing Secretary", "Finance & Banking", "2019-20"],
  ["Abdur Rahaman Bepary", "Organizational / Core Executive"],
  ["Mohammad Hizbullah", "Finance Secretary & Executive Member", "AGR", "2019-20"],
  ["Nazmus Sayadat", "Director, School of Entrepreneurship Development", "MKT", "2018-19"],
  ["Lamiya Islam", "Director, School of Spoken English", "MKT", "2019-20"],
  ["Fahmida Faiza Mitu", "Secretary / Executive"],
  ["Hasibul Hasan", "Secretary / Executive"],
  ["Anam Talukder", "Secretary / Executive"],
  ["Dhrubo Pandey", "Secretary / Executive"],
  ["Joti Adhikary", "Secretary / Executive"],
  ["MD. Hafizul Islam", "Secretary / Executive"],
  ["Azizur Rahman Santo", "Executive Member", "F&B", "2021-22"],
  ["Md. Rifat Islam", "Executive Member", "FE", "2021-22"],
  ["Mobinul Hoque", "Executive Member", "PS", "2020-21"],
  ["Md Amio Hasan", "Executive Member", "PS", "2021-22"],
  ["Mohammad Yahiya Rahman", "Executive Member", "F&B", "2021-22"],
  ["Reyad Ahmed Saikat", "Executive Member", "MGT", "2021-22"],
  ["Shuvo Biswas", "Executive Member", "PS", "2021-22"],
  ["Foyej Ullah", "Executive Member", "PAD", "2020-21"],
];

const EC_2022_23_ROWS: RawRosterRow[] = [
  ["Azizul Hakim Sobuj", "President"],
  ["Omar Faruk", "General Secretary", "MGT", "2018-19"],
  ["Md. Asan Ullah", "Vice-President"],
  ["Jarzis Ahammed", "Organizational Secretary"],
  ["Md. Itmam Hossain", "Finance Secretary", "F&B", "2019-20"],
  ["Jannatul Ferdous", "Public Relation Secretary"],
  ["Ismatara Erina", "Branding & Marketing Secretary", "MKT", "2019-20"],
  ["Dhrubo Pandey", "Content Creation Secretary"],
  ["Muslima Khanam", "Human Resource Secretary"],
  ["Arif Hossain", "IT Secretary", "EEE(C)", "2018-19"],
  ["Shahidul Islam Novel Sharker", "Director, School of Entrepreneurship Development", "MKT", "2018-19"],
  ["Mou Sultana Lima", "Director, School of Research & Publication", "F&B", "2019-20"],
  ["Abdur Rahaman Bepary", "Director, School of Spoken English", "THM", "2019-20"],
  ["Rocky Dey", "Executive Member", "EEE(C)", "2018-19"],
  ["Hasibul Hasan", "Executive Member"],
  ["Mst. Fatema Tuz Zohra Mim", "Executive Member", "F&B", "2020-21"],
  ["Nadim Hossen", "Executive Member", "MKT", "2020-21"],
  ["Arafat Shafin", "Executive Member", "F&B", "2020-21"],
  ["Md. Sayful Hasan Masum", "Executive Member", "MKT", "2020-21"],
  ["Imran Hossain", "Executive Member", "MKT", "2020-21"],
];

const EC_2021_22_ROWS: RawRosterRow[] = [
  ["Md. Rakib Sarker", "President"],
  ["Omour Farque Opu (Nirjhor Opu)", "General Secretary"],
  ["Azizul Hakim Sobuj", "Organizing Secretary"],
  ["Shanta Akter", "Fund Raising Secretary"],
  ["Azhar Uddin Ahmed Shorob", "Team Head of Branding & Marketing"],
  ["Biplob Chakraborty", "Executive of R&D Team"],
];

const EC_2017_21_ROWS: RawRosterRow[] = [
  ...FOUNDING_BODY.map(
    (f): RawRosterRow => [
      f.name,
      f.title,
      "",
      f.title === "Founding Adviser" ? "2017" : "2015-16",
    ]
  ),
  ["Naeem Hasan", "Human Resource Team (2020–21)"],
  ["Jarzis Ahammad", "Human Resource Team (2020–21)"],
  ["Nishat Ara Roshni", "Human Resource Team (2020–21)"],
  ["Tasnim Hasan Sumon", "Human Resource Team (2020–21)"],
  ["Biplob Chakravorty", "Human Resource Team (2020–21)"],
  ["Abir Mahmud", "Human Resource Team (2020–21)"],
  ["Azizul Hakim Sobuj", "Creative Team Leader (2020–21)"],
  ["Apshara Ghosh", "Creative Team Executive Member (2020–21)"],
];

export const DEFAULT_DIRECTORY_MEMBERS: DirectoryMember[] = [
  // Current 2025-26 Executive Committee
  ...EXECUTIVE_COMMITTEE_2025_26.map((m, idx): DirectoryMember => ({
    id: `ec-2025-26-${idx + 1}`,
    clubId: "",
    name: m.name,
    position: m.position,
    committeeId: "ec-2025-26",
    committeeTerm: "2025–26",
    tier: m.tier,
    department: m.department || "",
    faculty: "",
    session: m.batch || "",
    photoUrl: m.photo || "",
    note: m.note || "",
    memberType: "current_committee",
    sortOrder: idx + 1,
  })),
  // All Previous Committees verified from Official Facebook Page
  ...buildRows("ec-2024-25", "2024–25", "previous_committee", EC_2024_25_ROWS, 100),
  ...buildRows("ec-2023-24", "2023–24", "previous_committee", EC_2023_24_ROWS, 200),
  ...buildRows("ec-2022-23", "2022–23", "previous_committee", EC_2022_23_ROWS, 300),
  ...buildRows("ec-2021-22", "2021–22", "previous_committee", EC_2021_22_ROWS, 400),
  ...buildRows("ec-2017-21", "2017–21", "previous_committee", EC_2017_21_ROWS, 500),
  // Faculty Advisory Council
  ...ADVISORY_COUNCIL.map((adv, idx): DirectoryMember => ({
    id: `advisor-${idx + 1}`,
    clubId: "",
    name: adv.name,
    position: adv.role,
    committeeId: null,
    committeeTerm: "Advisory Council",
    tier: "executive-board",
    department: "",
    faculty: "GSTU Faculty",
    session: "",
    photoUrl: "",
    note: adv.note || "",
    memberType: "advisor",
    sortOrder: 600 + idx,
  })),
];
