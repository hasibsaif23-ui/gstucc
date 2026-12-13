"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Archive,
  ArrowRight,
  Bell,
  Calendar,
  ChevronDown,
  FileText,
  FolderSearch,
  MapPin,
  Pin,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { CLUB_NOTICES, ClubNoticeItem, NoticeGroup, NoticeSection } from "@/data/notices";
import { BrandDotGrid4x4, BrandSkewedBadge, BrandWaveCorner } from "@/components/BrandMotifs";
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

function NoticeCard({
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
    <article
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-white p-5 transition-all duration-200",
        isOpen
          ? "border-[#17595D] shadow-lg shadow-[#17595D]/10"
          : "border-[#CDE0DD] shadow-xs hover:-translate-y-0.5 hover:border-[#17595D]/60 hover:shadow-md"
      )}
    >
      <div
        className={cn(
          "absolute inset-y-0 left-0 w-1 transition-colors",
          notice.group === "pinned"
            ? "bg-[#1ECAD3]"
            : notice.group === "newest"
              ? "bg-[#17595D]"
              : "bg-slate-300"
        )}
      />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {notice.group === "pinned" && (
              <BrandSkewedBadge variant="forest" className="px-2.5 py-0.5">
                <Pin className="h-2.5 w-2.5" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">
                  Pinned
                </span>
              </BrandSkewedBadge>
            )}
            {notice.group === "newest" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#17595D] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                <Sparkles className="h-2.5 w-2.5" />
                Latest
              </span>
            )}
            {notice.group === "older" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#232935] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-200">
                <Archive className="h-2.5 w-2.5" />
                Oldest
              </span>
            )}
            <span className="rounded-full border border-[#CDE0DD] bg-[#E7F1EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#17595D]">
              {notice.section}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#4A5A6A]">
            <FileText className="h-3 w-3 text-[#17595D]" />
            {notice.refNo}
          </span>
        </div>

        <h3 className="mt-3 font-[family-name:var(--font-lexend)] text-base font-bold leading-snug text-[#232935] group-hover:text-[#17595D] transition-colors">
          {notice.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] font-mono text-[#17595D]">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {notice.date}
          </span>
          <span className="inline-flex items-center gap-1 text-[#4A5A6A]">
            <MapPin className="h-3 w-3" />
            {notice.venue}
          </span>
        </div>

        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#4A5A6A]">{notice.summary}</p>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="notice-details"
              initial={prefersReduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-3.5 rounded-xl border border-[#CDE0DD] bg-[#E7F1EF]/55 p-3.5 text-xs leading-relaxed text-[#232935]">
                {notice.details}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E7F1EF] pt-2.5">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2 py-1.5 -ml-2 text-xs font-semibold text-[#17595D] hover:bg-[#E7F1EF]/70 hover:text-[#063F38] transition-colors cursor-pointer"
        >
          <span>{isOpen ? "Hide Details" : "Read Notice"}</span>
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-200",
              isOpen && "rotate-180"
            )}
          />
        </button>

        <Link
          href={notice.actionHref}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg px-2 py-1.5 -mr-2 text-xs font-semibold text-[#232935] hover:bg-[#E7F1EF]/70 hover:text-[#17595D] transition-colors cursor-pointer"
        >
          <span>{notice.actionLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

export function NoticeBoardSection() {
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

  const pinnedCount = CLUB_NOTICES.filter((n) => n.group === "pinned").length;
  const newestCount = CLUB_NOTICES.filter((n) => n.group === "newest").length;
  const olderCount = CLUB_NOTICES.filter((n) => n.group === "older").length;

  const displayedNotices = CLUB_NOTICES.filter((n) => {
    if (selectedSection === "Other") return false;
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
      className="scroll-mt-28 relative overflow-hidden bg-[#E7F1EF] py-16 lg:py-20 border-t border-[#CDE0DD]"
    >
      <BrandWaveCorner position="bottom-left" variant="light" />
      <BrandDotGrid4x4 className="top-8 right-8 h-12 w-12 opacity-60 hidden sm:block" variant="light" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <ScrollReveal className="mb-7">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
            <Bell className="h-3.5 w-3.5 text-[#17595D]" />
            <span>Announcements &amp; Circulars</span>
          </div>
          <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight text-[#232935]">
            Notice Board &amp; Announcements
          </h2>
        </ScrollReveal>

        {/* Single-Row Unified Toolbar: Pinned | Latest | Oldest | Search Notice */}
        <div className="mb-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-[#CDE0DD] bg-white p-2.5 shadow-sm">
          {/* Left: Pinned -> Latest -> Oldest Tabs */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Notice timeline tabs">
            {[
              { id: "pinned" as NoticeGroup, label: "Pinned Posts", count: pinnedCount, icon: Pin },
              { id: "newest" as NoticeGroup, label: "Latest Posts", count: newestCount, icon: Sparkles },
              { id: "older" as NoticeGroup, label: "Oldest Posts", count: olderCount, icon: Archive },
            ].map((tab) => {
              const Icon = tab.icon;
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
                    "inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                    active
                      ? "bg-[#063F38] text-white shadow-sm"
                      : "bg-[#E7F1EF]/65 text-[#232935] hover:bg-[#E7F1EF] hover:text-[#17595D]"
                  )}
                >
                  <Icon className={cn("h-3.5 w-3.5", active ? "text-[#1ECAD3]" : "text-[#17595D]")} />
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                      active ? "bg-white/15 text-[#5EEAD4]" : "bg-white text-[#17595D]"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Search Input + Search Notice Section Dropdown */}
          <div ref={searchBoxRef} className="relative flex-1 lg:max-w-[440px]">
            <div className="flex items-center gap-1.5 rounded-xl border border-[#CDE0DD] bg-[#f7fbfa] p-1 focus-within:border-[#17595D] focus-within:bg-white">
              <div className="relative flex-1 flex items-center">
                <Search className="pointer-events-none ml-2.5 h-4 w-4 text-[#17595D] shrink-0" />
                <input
                  type="text"
                  inputMode="search"
                  value={searchQuery}
                  onFocus={() => setSearchMenuOpen(true)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search notices..."
                  aria-label="Search club notices"
                  className="w-full min-h-[38px] bg-transparent px-2.5 py-1.5 text-sm text-[#232935] placeholder:text-slate-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear notice search"
                    className="mr-1 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer shrink-0"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSearchMenuOpen((prev) => !prev)}
                aria-expanded={searchMenuOpen}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#17595D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#063F38] transition-colors cursor-pointer shrink-0"
              >
                <FolderSearch className="h-3.5 w-3.5" />
                <span>{selectedSection === "All" ? "Filter" : selectedSection}</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    searchMenuOpen && "rotate-180"
                  )}
                />
              </button>
            </div>

            {searchMenuOpen && (
              <div className="absolute right-0 left-0 top-full z-40 mt-2 rounded-2xl border border-[#CDE0DD] bg-white p-4 shadow-xl shadow-[#232935]/14">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#17595D] font-semibold">
                    Browse by Notice Category
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSection("All");
                      setSearchMenuOpen(false);
                    }}
                    className="inline-flex min-h-[32px] items-center px-2 text-xs font-medium text-[#17595D] hover:underline cursor-pointer"
                  >
                    {selectedSection !== "All" ? "Reset" : "Close"}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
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
                          "min-h-[40px] rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all cursor-pointer",
                          active
                            ? "border-[#17595D] bg-[#17595D] text-white shadow-xs"
                            : "border-[#CDE0DD] bg-[#E7F1EF]/55 text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF]"
                        )}
                      >
                        {sec === "All" ? "All Sections" : sec}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Active Search Info Bar */}
        {isSearchMode && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#CDE0DD] bg-white px-4 py-2.5 text-xs">
            <span className="text-[#4A5A6A]">
              Showing results in <strong className="text-[#17595D]">{selectedSection}</strong>
              {q ? (
                <>
                  {" "}
                  matching <strong className="text-[#232935]">&ldquo;{searchQuery}&rdquo;</strong>
                </>
              ) : null}{" "}
              ({displayedNotices.length} found)
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedSection("All");
                setSearchQuery("");
                setSearchMenuOpen(false);
              }}
              className="inline-flex min-h-[34px] items-center rounded-lg bg-[#E7F1EF] px-3 py-1 font-semibold text-[#17595D] hover:bg-[#17595D] hover:text-white transition-colors cursor-pointer"
            >
              Back to Tabs
            </button>
          </div>
        )}

        {/* Single-Page Compact Notice Cards Grid */}
        {displayedNotices.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {displayedNotices.map((notice) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                isOpen={expandedId === notice.id}
                onToggle={() => setExpandedId((prev) => (prev === notice.id ? null : notice.id))}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#17595D]/40 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F1EF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#17595D]">
                  Other Notice Inquiry
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-lexend)] text-xl font-bold text-[#232935]">
                  Looking for Another Circular, Membership Rule, or Wing Notice?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5A6A]">
                  {selectedSection === "Other"
                    ? "Check our Club Constitution or reach out to the GSTU Career Club team directly for departmental circulars, partnership queries, or wing-specific announcements."
                    : `No published notices matched "${searchQuery || selectedSection}". You can check the Club Constitution or contact our team directly.`}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/constitution"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#CDE0DD] bg-[#E7F1EF]/70 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#232935] hover:border-[#17595D] transition-colors cursor-pointer"
                >
                  <span>Club Constitution</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#17595D] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#063F38] transition-colors cursor-pointer"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
