"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Pin,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { CLUB_NOTICES, ClubNoticeItem, NoticeGroup, NoticeSection } from "@/data/notices";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const DEFAULT_NOTICE_SECTIONS: NoticeSection[] = [
  "All",
  "GM Recruitment",
  "Program & Seminar",
  "Skill Wings",
  "Competition",
  "Official Circular",
  "Other",
];

function MinimalNoticeRow({
  notice,
  isOpen,
  onToggle,
}: {
  notice: ClubNoticeItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <article className="group transition-colors hover:bg-[#f7fbfa]">
      <div className="flex flex-col gap-3 px-5 py-4 sm:px-6 sm:py-5 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#4A5A6A]">
            {notice.group === "pinned" && (
              <span className="inline-flex items-center gap-1 font-semibold text-[#17595D]">
                <Pin className="h-3 w-3" />
                Pinned
              </span>
            )}
            <span className="text-[#17595D] font-medium">{notice.date}</span>
            {notice.refNo && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-slate-500">{notice.refNo}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className="mt-1.5 text-left cursor-pointer focus:outline-none focus-visible:underline"
          >
            <h3 className="font-[family-name:var(--font-lexend)] text-[15px] sm:text-base font-semibold leading-snug text-[#232935] group-hover:text-[#17595D] transition-colors">
              {notice.title}
            </h3>
          </button>

          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4A5A6A] line-clamp-2">
            {notice.summary}
          </p>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                key="notice-details"
                initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-3.5 border-l-2 border-[#17595D] pl-4 py-1 text-xs sm:text-sm leading-relaxed text-[#232935] space-y-2">
                  <p>{notice.details || notice.summary}</p>
                  {notice.venue && (
                    <p className="font-mono text-[11px] text-[#4A5A6A]">
                      Venue: {notice.venue}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-3 shrink-0 md:pt-1">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#17595D] hover:bg-[#E7F1EF] transition-colors cursor-pointer"
          >
            <span>{isOpen ? "Less" : "Details"}</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-200",
                isOpen && "rotate-180"
              )}
            />
          </button>

          {notice.actionHref && (
            <Link
              href={notice.actionHref}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#CDE0DD] bg-white px-3 py-1.5 text-xs font-semibold text-[#232935] hover:border-[#17595D] hover:text-[#17595D] transition-colors cursor-pointer"
            >
              <span>{notice.actionLabel || "Open"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export function NoticeBoardSection({
  notices = CLUB_NOTICES,
}: {
  notices?: ClubNoticeItem[];
}) {
  const [activeTab, setActiveTab] = useState<NoticeGroup>("pinned");
  const [selectedSection, setSelectedSection] = useState<NoticeSection>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchMenuOpen, setSearchMenuOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  const q = searchQuery.trim().toLowerCase();
  const isSearchMode = selectedSection !== "All" || q.length > 0;

  const pinnedCount = notices.filter((n) => n.group === "pinned").length;
  const newestCount = notices.filter((n) => n.group === "newest").length;
  const olderCount = notices.filter((n) => n.group === "older").length;

  const displayedNotices = notices.filter((n) => {
    if (selectedSection === "Other") {
      return n.section === "Other";
    }
    if (isSearchMode) {
      const secOk = selectedSection === "All" || n.section === selectedSection;
      const qOk =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.section.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.date.toLowerCase().includes(q) ||
        n.refNo.toLowerCase().includes(q);
      return secOk && qOk;
    }
    return n.group === activeTab;
  });

  return (
    <section
      id="notices"
      aria-label="Official Club Notices and Announcements"
      className="scroll-mt-28 bg-white py-16 lg:py-20 border-t border-[#CDE0DD]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Minimal Editorial Header + Inline Controls */}
        <ScrollReveal className="flex flex-col gap-5 pb-6 border-b border-[#E7F1EF] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#17595D]">
              Official Notices
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold tracking-tight text-[#232935]">
              Notice Board
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Minimal Segmented Tabs: Pinned · Latest · Oldest */}
            <div
              className="inline-flex items-center rounded-xl bg-[#f3f7f6] p-1 border border-[#E7F1EF]"
              role="tablist"
              aria-label="Notice timeline tabs"
            >
              {[
                { id: "pinned" as NoticeGroup, label: "Pinned", count: pinnedCount },
                { id: "newest" as NoticeGroup, label: "Latest", count: newestCount },
                { id: "older" as NoticeGroup, label: "Oldest", count: olderCount },
              ].map((tab) => {
                const active = !isSearchMode && activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSelectedSection("All");
                      setSearchQuery("");
                      setSearchMenuOpen(false);
                    }}
                    className={cn(
                      "inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                      active
                        ? "bg-white text-[#232935] shadow-xs"
                        : "text-[#4A5A6A] hover:text-[#17595D]"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span className="font-mono text-[10px] text-[#17595D]">
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Minimal Search + Category Dropdown */}
            <div ref={searchBoxRef} className="relative sm:w-72">
              <div className="flex items-center rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] px-2.5 focus-within:border-[#17595D] focus-within:bg-white transition-colors">
                <Search className="h-3.5 w-3.5 text-[#17595D] shrink-0" />
                <input
                  type="text"
                  inputMode="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchMenuOpen(false);
                  }}
                  placeholder="Search notices..."
                  aria-label="Search club notices"
                  className="w-full min-h-[38px] bg-transparent px-2 text-xs sm:text-sm text-[#232935] placeholder:text-slate-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear notice search"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchMenuOpen((p) => !p)}
                  aria-label="Filter notice category"
                  aria-expanded={searchMenuOpen}
                  className={cn(
                    "inline-flex h-7 items-center gap-1 rounded-lg px-2 text-[11px] font-semibold transition-colors cursor-pointer shrink-0",
                    selectedSection !== "All"
                      ? "bg-[#17595D] text-white"
                      : "text-[#4A5A6A] hover:bg-[#E7F1EF] hover:text-[#17595D]"
                  )}
                >
                  <SlidersHorizontal className="h-3 w-3" />
                  <span className="hidden sm:inline">
                    {selectedSection === "All" ? "Filter" : selectedSection}
                  </span>
                </button>
              </div>

              {searchMenuOpen && (
                <div className="absolute right-0 left-0 top-full z-40 mt-2 rounded-xl border border-[#CDE0DD] bg-white p-3 shadow-xl shadow-[#232935]/10">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-[#4A5A6A]">
                    <span>CATEGORY</span>
                    {selectedSection !== "All" && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSection("All");
                          setSearchMenuOpen(false);
                        }}
                        className="text-[#17595D] hover:underline cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {DEFAULT_NOTICE_SECTIONS.map((sec) => {
                      const active = selectedSection === sec;
                      return (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => {
                            setSelectedSection(sec);
                            setSearchMenuOpen(false);
                          }}
                          className={cn(
                            "rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                            active
                              ? "bg-[#17595D] text-white"
                              : "bg-[#f3f7f6] text-[#232935] hover:bg-[#E7F1EF] hover:text-[#17595D]"
                          )}
                        >
                          {sec}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>

        {isSearchMode && (
          <div className="mt-4 flex items-center justify-between text-xs text-[#4A5A6A]">
            <span>
              Showing {displayedNotices.length} notice{displayedNotices.length === 1 ? "" : "s"}
              {selectedSection !== "All" ? ` in ${selectedSection}` : ""}
              {q ? ` for "${searchQuery}"` : ""}
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedSection("All");
                setSearchQuery("");
                setSearchMenuOpen(false);
              }}
              className="font-semibold text-[#17595D] hover:underline cursor-pointer"
            >
              Clear filter
            </button>
          </div>
        )}

        {/* Clean Hairline-Divided Notice List */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-[#CDE0DD] bg-white divide-y divide-[#E7F1EF]">
          {displayedNotices.length > 0 ? (
            displayedNotices.map((notice) => (
              <MinimalNoticeRow
                key={notice.id}
                notice={notice}
                isOpen={expandedId === notice.id}
                onToggle={() => setExpandedId((prev) => (prev === notice.id ? null : notice.id))}
              />
            ))
          ) : (
            <div className="px-6 py-10 text-center space-y-2">
              <p className="font-[family-name:var(--font-lexend)] text-sm font-semibold text-[#232935]">
                No notices matched your filter.
              </p>
              <p className="text-xs text-[#4A5A6A]">
                Check our{" "}
                <Link href="/constitution" className="text-[#17595D] underline">
                  Club Constitution
                </Link>{" "}
                or{" "}
                <Link href="/contact" className="text-[#17595D] underline">
                  contact our team
                </Link>{" "}
                for specific circulars.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
