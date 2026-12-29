import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Executive Committee, Past Committees & Find Membership",
  description:
    "Meet the GSTU Career Club (GSTUCC) Executive Committee, Faculty Advisors, Previous Executive Committees (2017–2025), and search the official Membership Details directory.",
  alternates: { canonical: "/committee" },
  openGraph: {
    title: "Executive Committee & Find Membership | GSTU Career Club (GSTUCC)",
    description:
      "Current and previous Executive Committees of GSTU Career Club plus the searchable Find Membership directory.",
    url: "/committee",
  },
};

export default function CommitteeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
