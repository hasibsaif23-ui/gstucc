import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Layers } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ScrollTimeline } from "@/components/ScrollTimeline";
import { BrandDiamondDivider, BrandOrbitalArc } from "@/components/BrandMotifs";
import { ScrollReveal, SpotlightCard, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { getLiveCmsData } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Strategic Initiatives & Roadmap (2026–2027)",
  description:
    "Explore GSTU Career Club’s six focus pillars and 13-month program calendar running from December 2026 through December 2027, including the Annual Campus Job Fair.",
  alternates: { canonical: "/initiatives" },
  openGraph: {
    title: "Upcoming Initiatives & 2026–27 Roadmap | GSTU Career Club (GSTUCC)",
    description:
      "Six strategic focus pillars and upcoming 13-month event roadmap of GSTU Career Club at GSTU.",
    url: "/initiatives",
  },
};

export default async function InitiativesPage() {
  const { settings } = await getLiveCmsData();
  const roadmapEntries = settings.roadmap.timeline.map((r) => ({
    id: r.id,
    date: r.date,
    badge: r.pillar,
    title: r.title,
    subtitle: r.format,
    description: r.description,
  }));

  return (
    <div>
      <PageHeader
        eyebrow="Upcoming Calendar · Dec 2026 – Dec 2027"
        title="Strategic Pillars &"
        accent="13-Month Roadmap"
        description="Six core pillars guiding 13 monthly initiatives—from our Campus Job Fair and skill clinics to civil-service prep, study-abroad summits, and departmental research sessions."
        breadcrumb="Initiatives"
      />

      {/* Six Operational Pillars */}
      <section className="relative overflow-hidden bg-[#E7F1EF]/55 py-16 lg:py-20 bg-brand-dots">
        <BrandOrbitalArc className="top-8 right-8 h-36 w-36 opacity-70 hidden lg:block" variant="light" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 flex items-center gap-2.5 text-[#17595D]">
            <Layers className="h-5 w-5" />
            <h2 className="font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#232935]">
              Six Focus Pillars for 2026–2027
            </h2>
          </ScrollReveal>

          <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {settings.roadmap.pillars.map((pillar) => (
              <StaggerItem key={pillar.code}>
                <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-[#CDE0DD] bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#17595D] hover:shadow-md">
                  <div className="relative z-10">
                    <span className="font-mono text-xs font-bold tracking-widest text-[#17595D]">
                      {pillar.code}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-lexend)] text-xl font-bold text-[#232935]">
                      {pillar.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5A6A]">{pillar.summary}</p>
                  </div>

                  <div className="relative z-10 mt-5 space-y-3 border-t border-[#E7F1EF] pt-4">
                    {pillar.initiatives.map((init) => (
                      <div key={init.title} className="rounded-xl bg-[#E7F1EF]/45 p-3">
                        <p className="font-[family-name:var(--font-lexend)] text-xs font-bold text-[#232935]">
                          {init.title}
                        </p>
                        <p className="mt-0.5 text-[11px] font-mono text-[#17595D]">{init.format}</p>
                        <p className="mt-1 text-xs text-[#4A5A6A]">{init.objective}</p>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Scroll-Animated 13-Month Roadmap */}
      <section className="bg-white py-20 border-t border-[#CDE0DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-12 flex flex-col gap-3 text-center">
            <span className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#E7F1EF] border border-[#CDE0DD] px-3.5 py-1 font-mono text-xs text-[#17595D]">
              <Compass className="h-3.5 w-3.5" /> 13-Month Schedule
            </span>
            <h2 className="font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold text-[#232935]">
              December 2026 — December 2027 Calendar
            </h2>
            <BrandDiamondDivider className="my-1" variant="light" />
            <p className="mx-auto max-w-2xl text-sm text-[#4A5A6A]">
              Opening with the Annual Campus Job Fair &amp; Career Expo and continuing with 12 monthly workshops, contests, and career summits through 2027.
            </p>
          </ScrollReveal>

          <ScrollTimeline entries={roadmapEntries} />

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#17595D] px-7 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#063F38] transition-colors cursor-pointer"
            >
              <span>Partner on an Upcoming 2026–27 Program</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
