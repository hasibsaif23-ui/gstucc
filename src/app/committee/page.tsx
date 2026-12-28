"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, Expand, History, Search, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { BrandDotGrid4x4 } from "@/components/BrandMotifs";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { PreviousCommitteesSection } from "@/components/PreviousCommitteesSection";
import { FindMembershipSection } from "@/components/FindMembershipSection";
import { useCms } from "@/components/CmsProvider";
import type { CommitteeMember } from "@/data/committee";
import { cn } from "@/lib/utils";

const TIERS: { id: "all" | CommitteeMember["tier"]; label: string }[] = [
  { id: "all", label: "All Positions" },
  { id: "executive-board", label: "Executive Board" },
  { id: "secretariat", label: "Secretariat" },
  { id: "directors", label: "Wing Directors" },
  { id: "executive-members", label: "Executive Members" },
];

export default function CommitteePage() {
  const { currentCommitteeMembers, advisors, committees, members } = useCms();
  const prefersReduced = useReducedMotion();
  const [tier, setTier] = useState<"all" | CommitteeMember["tier"]>("all");
  const [search, setSearch] = useState("");
  const [selectedMember, setSelectedMember] = useState<CommitteeMember | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMember(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredMembers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return currentCommitteeMembers.filter((m) => {
      const tOk = tier === "all" || m.tier === tier;
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.position.toLowerCase().includes(q) ||
        (m.department && m.department.toLowerCase().includes(q));
      return tOk && qOk;
    });
  }, [currentCommitteeMembers, tier, search]);

  return (
    <div>
      <PageHeader
        eyebrow="Leadership Roster · 2025–26 Term (Serving into 2026–27)"
        title="Executive Committee &"
        accent="Member Directory"
        description="Meet the current Executive Committee leading GSTU Career Club, browse every previous committee term since 2017, or search verified club membership details."
        breadcrumb="Committee"
      />

      {/* Current Executive Committee Section + Prominent "View Previous Committee" & "Find Membership" Jump Controls */}
      <section className="relative bg-[#E7F1EF]/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 border-b border-[#CDE0DD] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#17595D]">
                Current Executive Roster · 2025–26
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#232935]">
                Executive Committee ({currentCommitteeMembers.length} Members)
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#previous-committees"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#232935] px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#17595D] transition-colors cursor-pointer"
              >
                <History className="h-4 w-4 text-[#1ECAD3]" />
                <span>View Previous Committee</span>
              </a>
              <a
                href="#find-membership"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#17595D] bg-white px-5 py-2 text-xs sm:text-sm font-semibold text-[#17595D] hover:bg-[#17595D] hover:text-white transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4" />
                <span>Find Membership</span>
              </a>
            </div>
          </div>

          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {TIERS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTier(t.id)}
                  className={cn(
                    "cursor-pointer min-h-[40px] rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all",
                    tier === t.id
                      ? "bg-[#17595D] text-white shadow-sm"
                      : "border border-[#CDE0DD] bg-white text-[#232935] hover:border-[#17595D] hover:text-[#17595D]"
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
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter current committee..."
                aria-label="Search current committee members"
                className="w-full min-h-[42px] rounded-full border border-[#CDE0DD] bg-white py-2 pl-10 pr-9 text-sm text-[#232935] placeholder:text-slate-400 focus:border-[#17595D] focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear committee search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {filteredMembers.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredMembers.map((member) => {
                const initials = member.name
                  .split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase();
                const isBoard = member.tier === "executive-board";

                if (member.photo) {
                  return (
                    <article
                      key={`${member.position}-${member.name}`}
                      className={cn(
                        "group flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl",
                        isBoard
                          ? "border-[#17595D] bg-[#232935] text-white"
                          : "border-[#CDE0DD] bg-white text-[#232935]"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedMember(member)}
                        aria-label={`View card for ${member.name} — ${member.position}`}
                        className="relative aspect-[940/788] w-full overflow-hidden bg-white text-left cursor-pointer focus:outline-none"
                      >
                        <Image
                          src={member.photo}
                          alt={`${member.name} — ${member.position}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-2.5 right-2.5 rounded-full bg-[#232935]/70 p-1.5 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                          <Expand className="h-3.5 w-3.5" />
                        </span>
                      </button>

                      <div
                        className={cn(
                          "flex items-center justify-between gap-2 border-t px-4 py-2.5 text-[11px] font-mono",
                          isBoard
                            ? "border-white/10 bg-[#18212c] text-[#5EEAD4]"
                            : "border-[#E7F1EF] bg-white text-[#17595D]"
                        )}
                      >
                        <span className="truncate font-semibold uppercase tracking-wider">
                          {member.position}
                        </span>
                        {(member.department || member.batch) && (
                          <span
                            className={cn(
                              "shrink-0 rounded-full px-2 py-0.5 text-[10px]",
                              isBoard
                                ? "bg-white/10 text-slate-200"
                                : "bg-[#E7F1EF] text-[#232935]"
                            )}
                          >
                            {[member.department, member.batch].filter(Boolean).join(" · ")}
                          </span>
                        )}
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={`${member.position}-${member.name}`}
                    className={cn(
                      "flex flex-col justify-between rounded-2xl border p-6 transition-all hover:shadow-md",
                      isBoard
                        ? "border-[#17595D] bg-[#232935] text-white"
                        : "border-[#CDE0DD] bg-white text-[#232935]"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={cn(
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-[family-name:var(--font-lexend)] text-base font-bold",
                          isBoard
                            ? "bg-gradient-to-br from-[#063F38] to-[#1ECAD3] text-white"
                            : "bg-[#E7F1EF] text-[#17595D] border border-[#CDE0DD]"
                        )}
                      >
                        {initials}
                      </div>

                      {(member.department || member.batch) && (
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-1 font-mono text-[11px]",
                            isBoard
                              ? "bg-white/10 text-[#5EEAD4]"
                              : "bg-[#E7F1EF] text-[#4A5A6A]"
                          )}
                        >
                          {[member.department, member.batch].filter(Boolean).join(" · ")}
                        </span>
                      )}
                    </div>

                    <div className="mt-4">
                      <p
                        className={cn(
                          "font-mono text-xs uppercase tracking-wider",
                          isBoard ? "text-[#1ECAD3]" : "text-[#17595D]"
                        )}
                      >
                        {member.position}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-lexend)] text-lg font-bold">
                        {member.name}
                      </h3>
                      {member.note && (
                        <p
                          className={cn(
                            "mt-2 text-xs leading-relaxed",
                            isBoard ? "text-slate-300" : "text-[#4A5A6A]"
                          )}
                        >
                          {member.note}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#CDE0DD] bg-white p-10 text-center">
              <p className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
                No committee members matched &ldquo;{search}&rdquo;.
              </p>
              <p className="mt-1 text-sm text-[#4A5A6A]">
                Try searching by name, position, or department code (such as MKT, FE, IR, or AIS).
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Previous Executive Committees (Task #3: Click any term -> Formal Full Committee Roster + Official Pad) */}
      <PreviousCommitteesSection committees={committees} members={members} />

      {/* Find Membership Directory (Task #6: Science Club Style Search across Current & Previous Members) */}
      <FindMembershipSection members={members} committees={committees} />

      {/* Advisory Council */}
      <section className="relative overflow-hidden bg-white py-16">
        <BrandDotGrid4x4 className="top-8 right-8 h-12 w-12 opacity-45 hidden sm:block" variant="light" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-8 flex items-center gap-3">
            <Award className="h-6 w-6 text-[#17595D]" />
            <div>
              <h2 className="font-[family-name:var(--font-lexend)] text-2xl font-bold text-[#232935]">
                Faculty Advisory Council
              </h2>
              <p className="text-sm text-[#4A5A6A]">
                Faculty mentors supporting GSTU Career Club programs, standards, and long-term direction.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {advisors.map((adv) => (
              <div
                key={adv.name}
                className="rounded-2xl border border-[#CDE0DD] bg-[#E7F1EF]/45 p-5 transition-colors hover:border-[#17595D] hover:bg-white"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-[#17595D]">
                  {adv.role} · GSTU Career Club
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-lexend)] text-lg font-bold text-[#232935]">
                  {adv.name}
                </h3>
                {adv.note && <p className="mt-1 text-xs text-[#4A5A6A]">{adv.note}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Member Portrait Card Lightbox */}
      <AnimatePresence>
        {selectedMember?.photo && (
          <motion.div
            key="committee-lightbox"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedMember.name} template preview`}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#063F38]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReduced ? false : { scale: 0.95, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { scale: 0.95, y: 12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#1ECAD3]/35 bg-[#232935] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close card preview"
                className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#232935]/85 text-white hover:bg-[#17595D] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative aspect-[940/788] w-full bg-white">
                <Image
                  src={selectedMember.photo}
                  alt={`${selectedMember.name} — ${selectedMember.position}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 576px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-xs text-white">
                <div>
                  <p className="font-[family-name:var(--font-lexend)] text-sm font-bold">
                    {selectedMember.name}
                  </p>
                  <p className="font-mono text-[#1ECAD3]">{selectedMember.position}</p>
                </div>
                {(selectedMember.department || selectedMember.batch) && (
                  <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-slate-200">
                    {[selectedMember.department, selectedMember.batch].filter(Boolean).join(" · ")}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
