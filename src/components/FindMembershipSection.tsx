"use client";

import React, { useMemo, useState } from "react";
import { Award, Building2, GraduationCap, Hash, Search, User, Users, X } from "lucide-react";
import type { CommitteeRecord, DirectoryMember } from "@/lib/cmsTypes";
import { cn } from "@/lib/utils";

export function FindMembershipSection({
  members,
  committees,
}: {
  members: DirectoryMember[];
  committees: CommitteeRecord[];
}) {
  const [inputValue, setInputValue] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [selectedTerm, setSelectedTerm] = useState<string>("all");
  const [hasSearched, setHasSearched] = useState(false);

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

        {/* Term Quick-Filter Pills (Current + All Previous Committees) */}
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

        {/* Search Results Panel */}
        {showResultsGrid && (
          <div className="mt-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5A6A]">
              <span>
                Found <strong className="text-[#232935]">{results.length}</strong> record
                {results.length === 1 ? "" : "s"}
                {effectiveQuery ? ` matching "${inputValue || appliedQuery}"` : ""}
              </span>
              {(effectiveQuery || selectedTerm !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setInputValue("");
                    setAppliedQuery("");
                    setSelectedTerm("all");
                    setHasSearched(false);
                  }}
                  className="font-semibold text-[#17595D] hover:underline cursor-pointer"
                >
                  Reset Search
                </button>
              )}
            </div>

            {results.length > 0 ? (
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {results.slice(0, 60).map((m) => (
                  <article
                    key={m.id}
                    className="rounded-2xl border border-[#CDE0DD] bg-white p-4 shadow-2xs transition-all hover:border-[#17595D] hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-[family-name:var(--font-lexend)] text-sm font-bold leading-snug text-[#232935]">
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
                  </article>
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
    </section>
  );
}
