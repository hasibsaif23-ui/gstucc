export interface CommitteeMember {
  name: string;
  position: string;
  tier: "executive-board" | "secretariat" | "directors" | "executive-members";
  department?: string;
  batch?: string;
  note?: string;
  photo?: string;
}

export interface AdvisorMember {
  name: string;
  role: string;
  note?: string;
}

export interface PastLeader {
  name: string;
  role: string;
  term: string;
}

export interface FounderMember {
  name: string;
  title: string;
}

// Verified verbatim from Executive Committee 2025-26 .final.pdf + matched to official Committee Template graphics
export const EXECUTIVE_COMMITTEE_2025_26: CommitteeMember[] = [
  // Executive Board
  { name: "Fahmida Faiza Mitu", position: "President", tier: "executive-board", department: "MKT", batch: "2021-22", photo: "/images/committee/fahmida_faiza_mitu.webp" },
  { name: "Md Rifat Islam", position: "Vice-President", tier: "executive-board", department: "FE", batch: "2021-22", photo: "/images/committee/md_rifat_islam.webp" },
  { name: "Saifur Rahman", position: "Vice-President", tier: "executive-board", department: "FE", batch: "2021-22", photo: "/images/committee/saifur_rahman.webp" },
  { name: "Joti Adhikary", position: "General Secretary", tier: "executive-board", department: "AIS", batch: "2021-22", photo: "/images/committee/joti_adhikary.webp" },

  // Secretariat
  { name: "Mahmudul Hasan", position: "Organizing Secretary", tier: "secretariat", department: "MKT", batch: "2023-24", photo: "/images/committee/mahmudul_hasan.webp" },
  { name: "Mst. Shukra Zaman", position: "Assistant Organizing Secretary", tier: "secretariat", department: "PS", batch: "2022-23", photo: "/images/committee/mst_shukra_zaman.webp" },
  { name: "Nasim Raian", position: "Finance Secretary", tier: "secretariat", department: "ECO", batch: "2023-24", photo: "/images/committee/nasim_raian.webp" },
  { name: "Krisnanjali Biswas Liza", position: "HR Secretary", tier: "secretariat", department: "MKT", batch: "2022-23", photo: "/images/committee/krisnanjali_biswas_liza.webp" },
  { name: "Afsara Tasnim Jui", position: "Assistant HR Secretary", tier: "secretariat", department: "ENG", batch: "2023-24", photo: "/images/committee/afsara_tasnim_jui.webp" },
  { name: "Samia Zaman", position: "PR Secretary", tier: "secretariat", department: "IR", batch: "2023-24", photo: "/images/committee/samia_zaman.webp" },
  { name: "Samara Shahrin", position: "Assistant PR Secretary", tier: "secretariat", department: "IR", batch: "2024-25", photo: "/images/committee/samara_shahrin.webp" },
  { name: "Kabba", position: "Assistant PR Secretary", tier: "secretariat", department: "IR", batch: "2024-25", photo: "/images/committee/kabba.webp" },
  { name: "Jahidul Islam Shawon", position: "Branding & Marketing Secretary", tier: "secretariat", department: "PS", batch: "2023-24", photo: "/images/committee/jahidul_islam_shawon.webp" },
  { name: "Md. Fuzail Khan", position: "IT Secretary", tier: "secretariat", department: "THM", batch: "2023-24", photo: "/images/committee/md_fuzail_khan.webp" },
  { name: "Anonno Mazumder", position: "Assistant IT Secretary", tier: "secretariat", photo: "/images/committee/anonno_mazumder.webp" },
  { name: "Jahidul Islam Shayem", position: "Content Creation Secretary", tier: "secretariat", department: "FE", batch: "2023-24", photo: "/images/committee/jahidul_islam_shayem.webp" },
  { name: "Nadia Akter Upama", position: "Research and Development Secretary", tier: "secretariat", department: "MKT", batch: "2021-22", photo: "/images/committee/nadia_akter_upama.webp" },

  // Wing Directors
  { name: "Md Nazmul Hossan", position: "Director of Entrepreneurship", tier: "directors", department: "MKT", batch: "2023-24", photo: "/images/committee/md_nazmul_hossan.webp" },
  { name: "Nafisa Binte Zaker Soha", position: "Director of Cultural & Wellbeing", tier: "directors", department: "PSY", batch: "2023-24", photo: "/images/committee/nafisa_binte_zaker_soha.webp" },
  { name: "Sadnan Istiaque Sami", position: "Assistant Director of Cultural & Wellbeing", tier: "directors", department: "THM", batch: "2023-24", photo: "/images/committee/sadnan_istiaque_sami.webp" },
  { name: "Razin Khan", position: "Director of Photography", tier: "directors", department: "THM", batch: "2023-24", photo: "/images/committee/razin_khan.webp" },

  // Executive Members (Page 2 & Page 3)
  { name: "Zannatun Mazed", position: "Executive Member", tier: "executive-members", department: "FE", batch: "2023-24", photo: "/images/committee/zannatun_mazed.webp" },
  { name: "Naimul Islam", position: "Executive Member", tier: "executive-members", department: "ACCE", batch: "2024-25", photo: "/images/committee/naimul_islam.webp" },
  { name: "Md. Taiyem Khan", position: "Executive Member", tier: "executive-members", department: "ECO", batch: "2024-25", note: "Also Asst. Director, Debating & Public Speaking Wings (Nov 2026)", photo: "/images/committee/md_taiyem_khan.webp" },
  { name: "Naziha Tasnim Nuha", position: "Executive Member", tier: "executive-members", department: "PS", batch: "2024-25", photo: "/images/committee/naziha_tasnim_nuha.webp" },
  { name: "Tamim Mahamud Somoy", position: "Executive Member", tier: "executive-members", department: "AIS", batch: "2024-25", photo: "/images/committee/tamim_mahamud_somoy.webp" },
  { name: "Maliha Israt", position: "Executive Member", tier: "executive-members", department: "HIS", batch: "2021-22", photo: "/images/committee/maliha_israt.webp" },
  { name: "Progga Chakma", position: "Executive Member", tier: "executive-members", department: "IR", batch: "2023-24", photo: "/images/committee/progga_chakma.webp" },
  { name: "Mst. Mina Khatun", position: "Executive Member", tier: "executive-members", department: "IR", batch: "2023-24", photo: "/images/committee/mst_mina_khatun.webp" },
  { name: "Arpon Banerjee Durlav", position: "Executive Member", tier: "executive-members", department: "MKT", batch: "2023-24", photo: "/images/committee/arpon_banerjee_durlav.webp" },
  { name: "Anik Saha", position: "Executive Member", tier: "executive-members", department: "THM", batch: "2024-25", photo: "/images/committee/anik_saha.webp" },
  { name: "Mohuya Khatun", position: "Executive Member", tier: "executive-members", department: "FE", batch: "2023-24", photo: "/images/committee/mohuya_khatun.webp" },
  { name: "Nabiul Hasan", position: "Executive Member", tier: "executive-members", department: "THM", batch: "2024-25", photo: "/images/committee/nabiul_hasan.webp" },
  { name: "Salman A Rahman", position: "Executive Member", tier: "executive-members", department: "MKT", batch: "2024-25", note: "Also Director, Debating & Public Speaking Wings (Nov 2026)", photo: "/images/committee/salman_a_rahman.webp" },
  { name: "Md. Rezone", position: "Executive Member", tier: "executive-members", note: "Listed on Page 3 of EC 2025-26 PDF", photo: "/images/committee/md_rezone.webp" },
  { name: "Eshita", position: "Executive Member", tier: "executive-members", note: "Listed on Page 3 of EC 2025-26 PDF", photo: "/images/committee/eshita.webp" },
  { name: "Sakib Ahmed", position: "Executive Member", tier: "executive-members", note: "Listed on Page 3 of EC 2025-26 PDF", photo: "/images/committee/sakib_ahmed.webp" },
  { name: "Mehedi Milon", position: "Executive Member", tier: "executive-members", note: "Listed on Page 3 of EC 2025-26 PDF" },
];

export const ADVISORY_COUNCIL: AdvisorMember[] = [
  { name: "Imran Hossain", role: "Founding Advisor", note: "Associate Professor & Advisor, GSTU Career Club" },
  { name: "Dr. Arifuzzaman Rajib", role: "Advisor" },
  { name: "Md. Badrul Islam", role: "Advisor" },
  { name: "Md. Golam Sharoar", role: "Advisor" },
  { name: "Md. Faykuzzaman Mia", role: "Advisor" },
  { name: "Md. Asif Khaled", role: "Advisor" },
  { name: "Abdullah Al-Jubayer", role: "Advisor" },
  { name: "Zerin Tasnime", role: "Advisor" },
  { name: "Md. Rokonuzzaman", role: "Advisor" },
];

export const PAST_LEADERS: PastLeader[] = [
  { name: "Md. Rakib Sarker", role: "President", term: "Executive Committee 2021-22" },
  { name: "Omor Faruque Opu", role: "General Secretary", term: "Executive Committee 2021-22" },
  { name: "Azizul Hakim Sobuj", role: "President", term: "Executive Committee 2022-23" },
  { name: "Omar Faruk", role: "General Secretary", term: "Executive Committee 2022-23" },
  { name: "Arpita Sen", role: "General Secretary", term: "Executive Committee 2023-24" },
  { name: "Hasibul Hassan", role: "General Secretary", term: "Executive Committee 2024-25" },
];

export const FOUNDING_BODY: FounderMember[] = [
  { name: "Md. Imran Hossain", title: "Founding Adviser" },
  { name: "Ratnoprovo Roy", title: "Founder" },
  { name: "Abid Hassan", title: "Founder" },
  { name: "Fahad Kabir", title: "Co-Founder" },
  { name: "Shashayb Day Dodul", title: "Co-Founder" },
  { name: "Md. Sk. Masudunnabi", title: "Co-Founder" },
  { name: "Md. Rubayet Hasan", title: "Co-Founder" },
  { name: "Sheikh Murad Hossain", title: "Co-Founder" },
  { name: "Goutom Roy", title: "Co-Founder" },
  { name: "Farzana Tithi", title: "Co-Founder" },
  { name: "Sajol Ahmed", title: "Co-Founder" },
  { name: "Al Sahriyar", title: "Co-Founder" },
];
