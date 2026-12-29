import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Blog & Student Guides",
  description:
    "Read practical career guides, CV writing tips, presentation coaching, and undergraduate research insights published by GSTU Career Club (GSTUCC).",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Career Blog & Student Guides | GSTU Career Club (GSTUCC)",
    description:
      "Career development articles, CV writing advice, public speaking lessons, and higher-study guides from GSTU Career Club.",
    url: "/blog",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
