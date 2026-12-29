import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Club Governance & Constitution",
  description:
    "Overview of GSTU Career Club's organizational structure, membership tiers, wings, and student-led governance framework at Gopalganj Science and Technology University.",
  alternates: { canonical: "/constitution" },
};

export default function ConstitutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
