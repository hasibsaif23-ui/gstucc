import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Layers } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ScrollTimeline } from "@/components/ScrollTimeline";
import { ROADMAP_TIMELINE, STRATEGIC_PILLARS } from "@/data/roadmap";

export const metadata: Metadata = {
  title: "Strategic Initiatives & Roadmap (2026–2027)",
  description:
    "Explore GSTU Career Club’s six strategic operational pillars and 13-month implementation calendar from December 2026 through December 2027.",
};

export default function InitiativesPage() {
  const roadmapEntries = ROADMAP_TIMELINE.map((r) => ({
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
        eyebrow="Strategic Pipeline · Dec 2026 – Dec 2027"
        title="Strategic Pillars &"
        accent="Implementation Roadmap"
        description="Six structured operational pillars deploying 13 high-impact competitions, career clinics, civil-service prep tracks, higher-study summits, and faculty research roundtables."
        breadcrumb="Initiatives"
      />

      {/* Six Operational Pillars */}
      <section className="bg-[#f6f9f9] py-16 lg:py-20 bg-architectural-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center gap-2.5 text-[#0f5c61]">
            <Layers className="h-5 w-5" />
            <h2 className="font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#09121a]">
              Six Strategic Operational Pillars
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {STRATEGIC_PILLARS.map((pillar) => (
              <article
                key={pillar.code}
                className="flex flex-col justify-between rounded-2xl border border-[#d7e3e3] bg-white p-6 shadow-xs"
              >
                <div>
                  <span className="font-mono text-xs font-bold tracking-widest text-[#0f5c61]">
                    {pillar.code}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-lexend)] text-xl font-bold text-[#09121a]">
                    {pillar.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.summary}</p>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                  {pillar.initiatives.map((init) => (
                    <div key={init.title} className="rounded-xl bg-[#f6f9f9] p-3">
                      <p className="font-[family-name:var(--font-lexend)] text-xs font-bold text-[#09121a]">
                        {init.title}
                      </p>
                      <p className="mt-0.5 text-[11px] font-mono text-[#0f5c61]">{init.format}</p>
                      <p className="mt-1 text-xs text-slate-600">{init.objective}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll-Animated 13-Month Roadmap */}
      <section className="bg-white py-20 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-3 text-center">
            <span className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 font-mono text-xs text-[#0f5c61]">
              <Compass className="h-3.5 w-3.5" /> Master Implementation Timeline
            </span>
            <h2 className="font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold text-[#09121a]">
              December 2026 — December 2027 Calendar
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-slate-600">
              Beginning with the Annual Campus Job Fair &amp; Career Expo and continuing with 12 systematically paced flagship monthly programs across 2027.
            </p>
          </div>

          <ScrollTimeline entries={roadmapEntries} />

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f5c61] px-6 py-3 text-sm font-semibold text-white hover:bg-[#14747a] transition-colors cursor-pointer"
            >
              <span>Partner on an Upcoming 2026–27 Initiative</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
