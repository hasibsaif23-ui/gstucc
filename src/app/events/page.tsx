"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Calendar, Filter, MapPin, Search, UserCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { BentoEventGallery } from "@/components/BentoEventGallery";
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
        description="Search verified GSTU Career Club competitions, the 31-event 2026 operational record, nine years of historical programs, and captioned event photography."
        breadcrumb="Events & Gallery"
      />

      {/* Search + View Tabs + Category Filter Bar */}
      <section className="relative z-20 border-b border-slate-200 bg-white py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "featured", label: `Flagship Highlights (${FEATURED_EVENTS.length})` },
                { id: "calendar2026", label: "2026 Activity Log (31 Programs)" },
                { id: "archive", label: `Facebook Milestones (${HISTORICAL_EVENTS_2017_2026.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                  className={cn(
                    "cursor-pointer rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all",
                    activeTab === t.id
                      ? "bg-[#0f5c61] text-white shadow-sm"
                      : "bg-[#f6f9f9] text-slate-700 hover:bg-teal-50 hover:text-[#0f5c61]"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, speaker, or date..."
                aria-label="Search events"
                className="w-full rounded-xl border border-slate-200 bg-[#f6f9f9] py-2 pl-9 pr-3 text-sm text-[#09121a] focus:border-[#0f5c61] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {activeTab !== "archive" && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 mr-1">
                <Filter className="h-3.5 w-3.5" /> Filter:
              </span>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={cn(
                    "cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    category === c
                      ? "bg-[#09121a] text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#0f5c61]"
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
      <section className="bg-[#f6f9f9] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {activeTab === "featured" && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredFeatured.map((event) => (
                <article
                  key={event.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-[#0f5c61]/50 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0f5c61]/95 px-3 py-1 text-[11px] font-mono text-white">
                      {event.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#0f5c61]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" /> {event.date}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <MapPin className="h-3.5 w-3.5" /> {event.venue}
                        </span>
                      </div>
                      <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-lg font-bold text-[#09121a]">
                        {event.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{event.summary}</p>
                    </div>
                    <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600 flex items-center gap-1.5">
                      <UserCheck className="h-3.5 w-3.5 text-[#0f5c61] shrink-0" />
                      <span>{event.speakerOrPartner}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === "calendar2026" && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-[#091219] px-6 py-4 text-white flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-[family-name:var(--font-lexend)] text-lg font-bold">
                    Official 2026 Operational Record (31 Documented Programs)
                  </h2>
                  <p className="text-xs text-teal-200">
                    Verified from GSTUCC Institutional Grant Proposal &amp; Finance Wing Ledger (May–Oct 2026)
                  </p>
                </div>
                <span className="font-mono text-xs rounded-full bg-teal-900/60 px-3 py-1 text-teal-200">
                  Showing {filtered2026.length} entries
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {filtered2026.map((row) => (
                  <div
                    key={row.sl}
                    className="grid gap-3 px-6 py-4 sm:grid-cols-12 sm:items-center hover:bg-teal-50/40 transition-colors"
                  >
                    <div className="sm:col-span-1 font-mono text-xs font-bold text-[#0f5c61]">
                      #{row.sl}
                    </div>
                    <div className="sm:col-span-4">
                      <p className="font-[family-name:var(--font-lexend)] text-sm font-bold text-[#09121a]">
                        {row.title}
                      </p>
                      <span className="mt-1 inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {row.pillar}
                      </span>
                    </div>
                    <div className="sm:col-span-5 text-sm text-slate-700">{row.facilitator}</div>
                    <div className="sm:col-span-2 sm:text-right font-mono text-xs font-semibold text-[#0f5c61]">
                      {row.timeline}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "archive" && (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredHistorical.map((item) => (
                <div
                  key={`${item.date}-${item.title}`}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#0f5c61]/50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#0f5c61]">
                      {item.date}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">{item.location}</span>
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-lexend)] text-base font-bold text-[#09121a]">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Captioned Photo Gallery & Modal Lightbox */}
      <section id="gallery" className="bg-[#E7F1EF]/45 py-20 border-t border-[#CDE0DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
            Interactive Photo Archive
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl font-bold text-[#232935]">
            Club &amp; Event Photography Gallery
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Click any tile to inspect full captions, timestamps, and gallery navigation.
          </p>
        </div>

        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <BentoEventGallery showMarquee={false} />
        </div>
      </section>
    </div>
  );
}
