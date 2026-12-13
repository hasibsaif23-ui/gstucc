"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Award, Expand, History, Search, Users, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  ADVISORY_COUNCIL,
  CommitteeMember,
  EXECUTIVE_COMMITTEE_2025_26,
  PAST_LEADERS,
} from "@/data/committee";
import { cn } from "@/lib/utils";

const TIERS: { id: "all" | CommitteeMember["tier"]; label: string }[] = [
  { id: "all", label: "All Positions" },
  { id: "executive-board", label: "Executive Board" },
  { id: "secretariat", label: "Secretariat" },
  { id: "directors", label: "Wing Directors" },
  { id: "executive-members", label: "Executive Members" },
];

export default function CommitteePage() {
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
    return EXECUTIVE_COMMITTEE_2025_26.filter((m) => {
      const tOk = tier === "all" || m.tier === tier;
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.position.toLowerCase().includes(q) ||
        (m.department && m.department.toLowerCase().includes(q));
      return tOk && qOk;
    });
  }, [tier, search]);

  return (
    <div>
      <PageHeader
        eyebrow="Authoritative Roster · 2025–26 Term"
        title="Executive Committee &"
        accent="Advisory Council"
        description="Official executive committee leadership verified from the GSTU Career Club 2025–26 Charter Roster, paired with member cards, faculty advisors, and former leaders."
        breadcrumb="Committee"
      />

      {/* Filterable Executive Committee Roster with Official Template Portraits */}
      <section className="bg-[#E7F1EF]/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {TIERS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTier(t.id)}
                  className={cn(
                    "cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all",
                    tier === t.id
                      ? "bg-[#17595D] text-white shadow-sm"
                      : "border border-[#CDE0DD] bg-white text-[#232935] hover:border-[#17595D] hover:text-[#17595D]"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, role, or dept (MKT, FE, IR...)"
                aria-label="Search committee members"
                className="w-full rounded-full border border-[#CDE0DD] bg-white py-2 pl-9 pr-4 text-sm text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>
          </div>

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

              // Fallback layout if any roster member lacks a downloaded FB template card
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
                    <h2 className="mt-1 font-[family-name:var(--font-lexend)] text-lg font-bold">
                      {member.name}
                    </h2>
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
        </div>
      </section>

      {/* Advisory Council */}
      <section className="bg-white py-16 border-t border-[#CDE0DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-3">
            <Award className="h-6 w-6 text-[#17595D]" />
            <div>
              <h2 className="font-[family-name:var(--font-lexend)] text-2xl font-bold text-[#232935]">
                Faculty Advisory Council
              </h2>
              <p className="text-sm text-[#4A5A6A]">
                Faculty mentors &amp; constitutional advisors guiding GSTUCC governance.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ADVISORY_COUNCIL.map((adv) => (
              <div
                key={adv.name}
                className="rounded-2xl border border-[#CDE0DD] bg-[#E7F1EF]/45 p-5"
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

      {/* Former Presidents & General Secretaries (2021-2025) */}
      <section className="bg-gradient-to-br from-[#232935] via-[#13383b] to-[#063F38] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-3">
            <History className="h-6 w-6 text-[#1ECAD3]" />
            <div>
              <h2 className="font-[family-name:var(--font-lexend)] text-2xl font-bold">
                Alumni Executive Heritage (2021–2025)
              </h2>
              <p className="text-sm text-slate-300">
                Past Presidents &amp; General Secretaries recorded in the official EC 2025–26 roster.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PAST_LEADERS.map((leader) => (
              <div
                key={`${leader.term}-${leader.name}`}
                className="rounded-2xl border border-[#17595D]/60 bg-[#1b2430]/90 p-5"
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#1ECAD3]">
                  <span>{leader.term}</span>
                  <Users className="h-3.5 w-3.5" />
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-lexend)] text-lg font-bold text-white">
                  {leader.name}
                </h3>
                <p className="text-xs text-slate-300">{leader.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Member Portrait Card Lightbox */}
      {selectedMember?.photo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedMember.name} template preview`}
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#063F38]/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#1ECAD3]/35 bg-[#232935] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Close card preview"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#232935]/80 text-white hover:bg-[#17595D] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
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
          </div>
        </div>
      )}
    </div>
  );
}
