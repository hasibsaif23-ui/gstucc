"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Calendar, Filter, MapPin, Search, UserCheck, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { BentoEventGallery } from "@/components/BentoEventGallery";
import { ScrollReveal, SpotlightCard } from "@/components/MotionPrimitives";
import {
  EventCategory,
  FEATURED_EVENTS,
  HISTORICAL_EVENTS_2017_2026,
  PROGRAMS_2026_CALENDAR,
} from "@/data/events";
import { cn } from "@/lib/utils";

const CATEGORIES: EventCategory[] = [
  "All",
  "Competitions",
  "Career & Corporate",
  "Workshops & Skills",
  "Higher Studies",
  "Wellbeing & Campus",
];

export default function EventsPage() {
  const [category, setCategory] = useState<EventCategory>("All");
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"featured" | "calendar2026" | "archive">("featured");

  const filteredFeatured = useMemo(() => {
    return FEATURED_EVENTS.filter((e) => {
      const catOk = category === "All" || e.category === category;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.speakerOrPartner.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  const filtered2026 = useMemo(() => {
    return PROGRAMS_2026_CALENDAR.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.facilitator.toLowerCase().includes(q) ||
        p.pillar.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  const filteredHistorical = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HISTORICAL_EVENTS_2017_2026.filter(
      (h) =>
        !q ||
        h.title.toLowerCase().includes(q) ||
        h.date.toLowerCase().includes(q) ||
        h.location.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <PageHeader
        eyebrow="500+ Programs · 2017–2026 Archive"
        title="Events, Competitions &"
        accent="Club Gallery"
        description="Browse GSTU Career Club workshops and competitions, our 31-program 2026 activity log, nine years of campus milestones, and captioned event photos."
        breadcrumb="Events & Gallery"
      />

      {/* Search + View Tabs + Category Filter Bar */}
      <section className="relative z-20 border-b border-[#CDE0DD] bg-white py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "featured", label: `Flagship Highlights (${FEATURED_EVENTS.length})` },
                { id: "calendar2026", label: "2026 Activity Log (31)" },
                { id: "archive", label: `Club Milestones (${HISTORICAL_EVENTS_2017_2026.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                  className={cn(
                    "cursor-pointer min-h-[42px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all",
                    activeTab === t.id
                      ? "bg-[#17595D] text-white shadow-sm"
                      : "bg-[#E7F1EF]/70 text-[#232935] hover:bg-[#E7F1EF] hover:text-[#17595D]"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
              <input
                type="text"
                inputMode="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events, speakers, dates..."
                aria-label="Search events"
                className="w-full min-h-[42px] rounded-xl border border-[#CDE0DD] bg-[#f7fbfa] py-2 pl-10 pr-9 text-sm text-[#232935] placeholder:text-slate-400 focus:border-[#17595D] focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {activeTab !== "archive" && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[#4A5A6A] mr-1">
                <Filter className="h-3.5 w-3.5" /> Filter:
              </span>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={cn(
                    "cursor-pointer min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                    category === c
                      ? "bg-[#232935] text-white"
                      : "border border-[#CDE0DD] bg-white text-[#232935] hover:border-[#17595D] hover:text-[#17595D]"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Archive Content */}
      <section className="bg-[#E7F1EF]/45 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {activeTab === "featured" && (
            filteredFeatured.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredFeatured.map((event) => (
                  <SpotlightCard
                    key={event.id}
                    className="group flex flex-col rounded-2xl border border-[#CDE0DD] bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-[#17595D] hover:shadow-xl"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#232935]">
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#063F38]/95 border border-[#1ECAD3]/30 px-3 py-1 text-[11px] font-mono text-white">
                        {event.category}
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#17595D]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" /> {event.date}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#4A5A6A]">
                            <MapPin className="h-3.5 w-3.5" /> {event.venue}
                          </span>
                        </div>
                        <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-lg font-bold text-[#232935]">
                          {event.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A5A6A]">{event.summary}</p>
                      </div>
                      <div className="mt-4 border-t border-[#E7F1EF] pt-3 text-xs text-[#4A5A6A] flex items-center gap-1.5">
                        <UserCheck className="h-3.5 w-3.5 text-[#17595D] shrink-0" />
                        <span>{event.speakerOrPartner}</span>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#CDE0DD] bg-white p-10 text-center">
                <p className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
                  No featured events matched your filter.
                </p>
                <p className="mt-1 text-sm text-[#4A5A6A]">
                  Try clearing the search box or switching to All categories.
                </p>
              </div>
            )
          )}

          {activeTab === "calendar2026" && (
            <div className="overflow-hidden rounded-2xl border border-[#CDE0DD] bg-white shadow-sm">
              <div className="border-b border-[#CDE0DD] bg-gradient-to-r from-[#232935] via-[#13383b] to-[#063F38] px-6 py-4 text-white flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-[family-name:var(--font-lexend)] text-lg font-bold">
                    2026 Activity Calendar (31 Documented Programs)
                  </h2>
                  <p className="text-xs text-[#5EEAD4]">
                    Workshops, competitions, recruitment drives, and guest talks hosted across May–October 2026.
                  </p>
                </div>
                <span className="font-mono text-xs rounded-full bg-white/10 border border-[#1ECAD3]/30 px-3 py-1 text-[#5EEAD4]">
                  Showing {filtered2026.length} entries
                </span>
              </div>

              <div className="divide-y divide-[#E7F1EF]">
                {filtered2026.length > 0 ? (
                  filtered2026.map((row) => (
                    <div
                      key={row.sl}
                      className="grid gap-3 px-6 py-4 sm:grid-cols-12 sm:items-center hover:bg-[#E7F1EF]/45 transition-colors"
                    >
                      <div className="sm:col-span-1 font-mono text-xs font-bold text-[#17595D]">
                        #{row.sl}
                      </div>
                      <div className="sm:col-span-4">
                        <p className="font-[family-name:var(--font-lexend)] text-sm font-bold text-[#232935]">
                          {row.title}
                        </p>
                        <span className="mt-1 inline-block rounded bg-[#E7F1EF] px-2 py-0.5 text-[11px] font-medium text-[#17595D]">
                          {row.pillar}
                        </span>
                      </div>
                      <div className="sm:col-span-5 text-sm text-[#4A5A6A]">{row.facilitator}</div>
                      <div className="sm:col-span-2 sm:text-right font-mono text-xs font-semibold text-[#17595D]">
                        {row.timeline}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-10 text-center text-sm text-[#4A5A6A]">
                    No 2026 programs matched &ldquo;{query}&rdquo;.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "archive" && (
            filteredHistorical.length > 0 ? (
              <div className="grid gap-3 md:grid-cols-2">
                {filteredHistorical.map((item) => (
                  <div
                    key={`${item.date}-${item.title}`}
                    className="flex flex-col justify-between rounded-2xl border border-[#CDE0DD] bg-white p-5 hover:border-[#17595D] hover:shadow-sm transition-all"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#17595D]">
                        {item.date}
                      </span>
                      <span className="text-[11px] font-mono text-[#4A5A6A]">{item.location}</span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
                      {item.title}
                    </h3>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#CDE0DD] bg-white p-10 text-center text-sm text-[#4A5A6A]">
                No milestones matched &ldquo;{query}&rdquo;.
              </div>
            )
          )}
        </div>
      </section>

      {/* Captioned Photo Gallery & Modal Lightbox */}
      <section id="gallery" className="bg-white py-20 border-t border-[#CDE0DD]">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
            Photo Archive
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl font-bold text-[#232935]">
            Club &amp; Event Photography Gallery
          </h2>
          <p className="mt-2 text-sm text-[#4A5A6A]">
            Select any photo to open it full-size with event details and keyboard navigation.
          </p>
        </ScrollReveal>

        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <BentoEventGallery showMarquee={false} />
        </div>
      </section>
    </div>
  );
}
