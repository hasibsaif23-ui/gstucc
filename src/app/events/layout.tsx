import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events, Workshops & Photo Gallery",
  description:
    "Browse GSTU Career Club (GSTUCC) flagship events, campus job fairs, workshops, competitions, 2026 activity log, and 2017–2026 historical milestones.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Events, Workshops & Photo Gallery | GSTU Career Club (GSTUCC)",
    description:
      "Explore GSTUCC's flagship competitions, career workshops, corporate sessions, and campus job fairs at Gopalganj Science and Technology University.",
    url: "/events",
  },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
