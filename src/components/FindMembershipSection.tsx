"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, Building2, Calendar, GraduationCap, Hash, RotateCcw, Search, User, Users, X } from "lucide-react";
import type { CommitteeRecord, DirectoryMember } from "@/lib/cmsTypes";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export function FindMembershipSection({
  members,
  committees,
  showTermFilters = true,
}: {
  members: DirectoryMember[];
  committees: CommitteeRecord[];
  showTermFilters?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [inputValue, setInputValue] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [selectedTerm, setSelectedTerm] = useState<string>("all");
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedMember, setSelectedMember] = useState<DirectoryMember | null>(null);

  useEffect(() => {
    if (!selectedMember) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMember(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedMember]);

  const termOptions = useMemo(() => {
    const set = new Set<string>();
    committees.forEach((c) => {
      if (c.term) set.add(c.term);
    });
    members.forEach((m) => {
      if (m.committeeTerm) set.add(m.committeeTerm);
    });
    return Array.from(set);
  }, [committees, members]);

  const effectiveQuery = (inputValue || appliedQuery).trim().toLowerCase();

  const results = useMemo(() => {
    return members.filter((m) => {
      const termOk =
        selectedTerm === "all" ||
        m.committeeTerm === selectedTerm ||
        (selectedTerm === "general" && m.memberType === "general_member");
      if (!effectiveQuery) {
        return termOk;
      }
      const haystack = [
        m.name,
        m.clubId,
        m.position,
        m.department,
        m.faculty,
        m.session,
        m.committeeTerm,
        m.note,
      ]
        .join(" ")
        .toLowerCase();
      return termOk && haystack.includes(effectiveQuery);
    });
  }, [members, effectiveQuery, selectedTerm]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(inputValue);
    setHasSearched(true);
  };

  const showResultsGrid = hasSearched || effectiveQuery.length > 0 || selectedTerm !== "all";

  return (
    <section
      id="find-membership"
      aria-label="Find Membership Directory"
      className="scroll-mt-28 relative overflow-hidden border-y border-[#CDE0DD] bg-[#f4f9f8] py-16 lg:py-20"
    >
      {/* Subtle Architectural Pattern Background inspired by clean Membership Details reference */}
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="bg-brand-dots pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header + Accent Bar matching Science Club Membership Details reference */}
        <div className="text-center">
          <h2 className="font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17595D]">
            Membership Details
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#1ECAD3]" />
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#4A5A6A]">
            Find details by entering a Name, Club ID, Department, Faculty, Session, or Designation.
          </p>
        </div>

        {/* Clean Wide Joined Search Box + Search Button */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-2xl flex-col gap-2.5 sm:flex-row sm:gap-0"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
            <input
              type="text"
              inputMode="search"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (e.target.value.trim()) setHasSearched(true);
              }}
              placeholder="Enter Name, Club ID, Department, Faculty, or Session..."
              aria-label="Find membership by Name, Club ID, Department, Faculty, or Session"
              className="w-full min-h-[50px] rounded-xl sm:rounded-r-none border border-[#CDE0DD] bg-white pl-11 pr-10 text-sm text-[#232935] placeholder:text-slate-400 shadow-xs focus:border-[#17595D] focus:outline-none"
            />
            {inputValue && (
              <button
                type="button"
                onClick={() => {
                  setInputValue("");
                  setAppliedQuery("");
                }}
                aria-label="Clear membership search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="min-h-[50px] rounded-xl sm:rounded-l-none bg-[#17595D] px-8 text-sm font-bold text-white shadow-sm hover:bg-[#063F38] transition-colors cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>

        {/* Term Quick-Filter Pills (Shown on /committee; hidden on Homepage for ultra-clean search) */}
        {showTermFilters && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedTerm("all");
                setHasSearched(true);
              }}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                selectedTerm === "all" && showResultsGrid
                  ? "bg-[#232935] text-white"
                  : "border border-[#CDE0DD] bg-white text-[#232935] hover:border-[#17595D] hover:text-[#17595D]"
              )}
            >
              All Members ({members.length})
            </button>
            {termOptions.map((term) => {
              const count = members.filter((m) => m.committeeTerm === term).length;
              const active = selectedTerm === term;
              return (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSelectedTerm(term);
                    setHasSearched(true);
                  }}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "bg-[#17595D] text-white shadow-xs"
                      : "border border-[#CDE0DD] bg-white text-[#232935] hover:border-[#17595D] hover:text-[#17595D]"
                  )}
                >
                  {term} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Search Results Panel */}
        {showResultsGrid && (
          <div className="mt-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5A6A]">
              <span>
                Found <strong className="text-[#232935]">{results.length}</strong> record
                {results.length === 1 ? "" : "s"}
                {effectiveQuery ? ` matching "${inputValue || appliedQuery}"` : ""}
              </span>
              {(effectiveQuery || selectedTerm !== "all" || hasSearched) && (
                <button
                  type="button"
                  onClick={() => {
                    setInputValue("");
                    setAppliedQuery("");
                    setSelectedTerm("all");
                    setHasSearched(false);
                  }}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#17595D]/40 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#17595D] shadow-2xs transition-colors hover:bg-[#17595D] hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Search</span>
                </button>
              )}
            </div>

            {results.length > 0 ? (
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {results.slice(0, 60).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMember(m)}
                    aria-label={`View membership details for ${m.name}`}
                    className="group text-left rounded-2xl border border-[#CDE0DD] bg-white p-4 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#17595D] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17595D] cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-[family-name:var(--font-lexend)] text-sm font-bold leading-snug text-[#232935] group-hover:text-[#17595D] transition-colors">
                          {m.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold leading-snug text-[#17595D] break-words">
                          {m.position}
                        </p>
                      </div>
                      {m.committeeTerm && (
                        <span className="shrink-0 rounded-full bg-[#E7F1EF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#063F38]">
                          {m.committeeTerm}
                        </span>
                      )}
                    </div>

                    <div className="mt-3 space-y-1 border-t border-[#E7F1EF] pt-2.5 text-[11px] text-[#4A5A6A]">
                      {m.clubId && (
                        <p className="flex items-center gap-1.5 font-mono">
                          <Hash className="h-3 w-3 text-[#17595D]" />
                          <span>Club ID: {m.clubId}</span>
                        </p>
                      )}
                      {(m.department || m.session) && (
                        <p className="flex items-center gap-1.5">
                          <GraduationCap className="h-3.5 w-3.5 text-[#17595D] shrink-0" />
                          <span>
                            {[m.department && `Dept: ${m.department}`, m.session && `Session: ${m.session}`]
                              .filter(Boolean)
                              .join(" · ")}
                          </span>
                        </p>
                      )}
                      {m.faculty && (
                        <p className="flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5 text-[#17595D] shrink-0" />
                          <span>Faculty: {m.faculty}</span>
                        </p>
                      )}
                      {!m.clubId && !m.department && !m.session && !m.faculty && (
                        <p className="flex items-center gap-1.5">
                          {m.memberType === "advisor" ? (
                            <Award className="h-3.5 w-3.5 text-[#17595D]" />
                          ) : (
                            <User className="h-3.5 w-3.5 text-[#17595D]" />
                          )}
                          <span>GSTU Career Club Verified Roster</span>
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#CDE0DD] bg-white p-10 text-center">
                <Users className="mx-auto h-7 w-7 text-[#17595D]/50" />
                <p className="mt-2 font-[family-name:var(--font-lexend)] text-sm font-bold text-[#232935]">
                  No member matched &ldquo;{inputValue || appliedQuery}&rdquo;
                </p>
                <p className="mt-1 text-xs text-[#4A5A6A]">
                  Try searching by partial name, department code (MKT, AIS, FE, IR, CSE), session, or committee year.
                </p>
              </div>
            )}

            {results.length > 60 && (
              <p className="mt-4 text-center text-xs text-[#4A5A6A]">
                Showing first 60 of {results.length} matching records. Type a name, ID, or department to narrow results.
              </p>
            )}
          </div>
        )}
      </div>
      {/* Portaled Member Detail Popup Modal (Name, Designation, Committee Year / Session) */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {selectedMember && (
              <motion.div
                key="member-detail-modal"
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.16 }}
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedMember.name} membership details`}
                onClick={() => setSelectedMember(null)}
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#081319]/88 p-4 sm:p-6 backdrop-blur-md"
              >
                <motion.div
                  initial={prefersReduced ? false : { scale: 0.95, y: 12 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { scale: 0.96, y: 10 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#CDE0DD]/30 bg-white text-[#232935] shadow-2xl"
                >
                  <div className="flex items-start justify-between gap-3 bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-6 py-5 text-white">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5EEAD4]">
                        Verified Membership Record
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-lexend)] text-xl font-bold leading-snug">
                        {selectedMember.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedMember(null)}
                      aria-label="Close member details"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="rounded-2xl border border-[#CDE0DD] bg-[#f4f9f8] p-4 space-y-3">
                      <div className="flex items-start justify-between gap-3 border-b border-[#CDE0DD]/70 pb-3">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#4A5A6A]">
                          Name
                        </span>
                        <span className="text-right font-[family-name:var(--font-lexend)] text-sm font-bold text-[#232935]">
                          {selectedMember.name}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3 border-b border-[#CDE0DD]/70 pb-3">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#4A5A6A]">
                          Designation
                        </span>
                        <span className="text-right text-sm font-semibold text-[#17595D]">
                          {selectedMember.position}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#4A5A6A]">
                          <Calendar className="h-3.5 w-3.5 text-[#17595D]" />
                          Committee Year / Session
                        </span>
                        <span className="text-right font-mono text-sm font-semibold text-[#232935]">
                          {selectedMember.committeeTerm || selectedMember.session || "GSTU Career Club"}
                        </span>
                      </div>
                    </div>

                    {(selectedMember.clubId ||
                      selectedMember.department ||
                      selectedMember.faculty ||
                      selectedMember.session ||
                      selectedMember.note) && (
                      <div className="space-y-2 text-xs text-[#4A5A6A] px-1">
                        {selectedMember.clubId && (
                          <p className="flex items-center justify-between gap-2">
                            <span className="font-mono uppercase text-[10px]">Club ID</span>
                            <span className="font-mono font-semibold text-[#232935]">
                              {selectedMember.clubId}
                            </span>
                          </p>
                        )}
                        {selectedMember.department && (
                          <p className="flex items-center justify-between gap-2">
                            <span className="font-mono uppercase text-[10px]">Department</span>
                            <span className="font-semibold text-[#232935]">
                              {selectedMember.department}
                            </span>
                          </p>
                        )}
                        {selectedMember.session && (
                          <p className="flex items-center justify-between gap-2">
                            <span className="font-mono uppercase text-[10px]">Academic Session</span>
                            <span className="font-mono font-semibold text-[#232935]">
                              {selectedMember.session}
                            </span>
                          </p>
                        )}
                        {selectedMember.faculty && (
                          <p className="flex items-center justify-between gap-2">
                            <span className="font-mono uppercase text-[10px]">Faculty</span>
                            <span className="font-semibold text-[#232935]">
                              {selectedMember.faculty}
                            </span>
                          </p>
                        )}
                        {selectedMember.note && (
                          <p className="pt-1 text-xs leading-relaxed text-[#4A5A6A] border-t border-[#E7F1EF]">
                            {selectedMember.note}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
