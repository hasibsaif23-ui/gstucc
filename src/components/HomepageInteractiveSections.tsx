"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Search, X } from "lucide-react";
import { FEATURED_EVENTS, FeaturedEvent } from "@/data/events";
import { CLUB_WINGS } from "@/data/organization";
import { BrandWaveCorner } from "@/components/BrandMotifs";
import { EventDetailModal, EventPopupItem } from "@/components/EventDetailModal";
import { ScrollReveal, SpotlightCard } from "@/components/MotionPrimitives";
import type { CmsEventCategory } from "@/lib/cmsTypes";
import { cn } from "@/lib/utils";

// Task #4: "Recent" FIRST before "All", followed by category filters
const CATEGORIES: CmsEventCategory[] = [
  "Recent",
  "All",
  "Competitions",
  "Career & Corporate",
  "Workshops & Skills",
  "Higher Studies",
  "Wellbeing & Campus",
];

export function WingsShowcaseGrid() {
  return (
    <section className="relative overflow-hidden bg-[#E7F1EF] py-20 lg:py-24 bg-brand-dots">
      <BrandWaveCorner position="top-right" variant="light" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
              Constitutional Structure · Art. 4.04 &amp; Schools
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight text-[#232935]">
              Six Specialized Wings &amp; Schools
            </h2>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17595D] hover:text-[#063F38] transition-colors cursor-pointer"
          >
            <span>Inspect Academic &amp; Wing Structure</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLUB_WINGS.map((wing) => (
            <article
              key={wing.code}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#CDE0DD] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#17595D] hover:shadow-lg"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#063F38] via-[#17595D] to-transparent opacity-80" />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold tracking-widest text-[#17595D]">
                    {wing.code}
                  </span>
                  <span className="rounded-full bg-[#E7F1EF] border border-[#CDE0DD] px-2.5 py-0.5 text-[11px] font-medium text-[#17595D]">
                    {wing.status}
                  </span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-lexend)] text-lg font-bold text-[#232935] group-hover:text-[#17595D] transition-colors">
                  {wing.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5A6A]">{wing.focus}</p>
              </div>

              <div className="mt-5 border-t border-[#E7F1EF] pt-4 space-y-1.5">
                {wing.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-xs text-[#232935]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#17595D] shrink-0" />
                    <span className="line-clamp-1">{h}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedEventsInteractive({
  events = FEATURED_EVENTS,
}: {
  events?: FeaturedEvent[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<CmsEventCategory>("Recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePopup, setActivePopup] = useState<EventPopupItem | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (selectedCategory === "Recent" && !q) {
      return events.slice(0, 5);
    }
    return events.filter((e) => {
      const catOk =
        selectedCategory === "Recent" ||
        selectedCategory === "All" ||
        e.category === selectedCategory;
      const qOk =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.date.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.speakerOrPartner.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [events, searchQuery, selectedCategory]);

  const isFiveColRecent = selectedCategory === "Recent" && !searchQuery.trim();

  return (
    <section
      id="previous-events"
      className="scroll-mt-28 bg-white py-20 lg:py-24 border-t border-[#CDE0DD]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
            500+ Total Programs · Club Archive
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight text-[#232935]">
            Previous Events &amp; Flagship Programs
          </h2>
        </ScrollReveal>

        {/* Tabs: Recent -> All -> Category Filters + Inline Event Search */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Event Categories"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "cursor-pointer min-h-[38px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all",
                  active
                    ? "bg-[#232935] text-white shadow-sm"
                    : "border border-[#CDE0DD] bg-[#E7F1EF]/70 text-[#232935] hover:border-[#17595D] hover:text-[#17595D]"
                )}
              >
                {cat === "Recent" ? "Recent Events" : cat}
              </button>
            );
          })}

          <div className="relative flex-1 min-w-[220px] sm:max-w-[260px] sm:ml-auto">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#17595D]" />
            <input
              type="text"
              inputMode="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events..."
              aria-label="Search events by name"
              className="w-full min-h-[40px] rounded-full border border-[#CDE0DD] bg-[#f7fbfa] py-2 pl-9 pr-9 text-sm text-[#232935] placeholder:text-slate-400 focus:border-[#17595D] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear event search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Clean Event Cards: ONLY Photo + Date + Event Name (No AI tags or cluttered descriptions; click card to open full popup!) */}
        {filtered.length > 0 ? (
          <div
            className={cn(
              "mt-8 grid gap-5",
              isFiveColRecent
                ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
                : "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            )}
          >
            {filtered.map((event) => (
              <button
                key={event.id}
                type="button"
                onClick={() =>
                  setActivePopup({
                    title: event.title,
                    date: event.date,
                    image: event.image,
                    description: event.summary,
                    venue: event.venue,
                    speakerOrPartner: event.speakerOrPartner,
                  })
                }
                aria-label={`View event details for ${event.title}`}
                className="group text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17595D] cursor-pointer"
              >
                <SpotlightCard className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#CDE0DD] bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#17595D] hover:shadow-xl">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#232935]">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 22vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="relative z-10 flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium text-[#17595D]">
                        <Calendar className="h-3 w-3 shrink-0" />
                        <span>{event.date}</span>
                      </p>

                      <h3 className="mt-1.5 font-[family-name:var(--font-lexend)] text-[15px] font-bold leading-snug text-[#232935] group-hover:text-[#17595D] transition-colors line-clamp-2">
                        {event.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-[11px] font-medium text-[#4A5A6A] group-hover:text-[#17595D] transition-colors">
                      Click to view details →
                    </p>
                  </div>
                </SpotlightCard>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-[#CDE0DD] bg-[#E7F1EF]/45 p-8 text-center">
            <p className="font-[family-name:var(--font-lexend)] text-base font-semibold text-[#232935]">
              No matching events found for &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-1 text-sm text-[#4A5A6A]">
              Try a different keyword or browse our full 2017–2026 event archive.
            </p>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <Link
            href="/events"
            className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-8 py-3.5 font-[family-name:var(--font-lexend)] text-sm sm:text-base font-bold text-white shadow-lg shadow-[#17595D]/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
          >
            <span>View All Events &amp; Explore More</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <EventDetailModal event={activePopup} onClose={() => setActivePopup(null)} />
    </section>
  );
}
