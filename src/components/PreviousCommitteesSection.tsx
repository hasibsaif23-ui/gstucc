"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, ChevronRight, FileImage, History, Users, X } from "lucide-react";
import { BrandWaveCorner } from "@/components/BrandMotifs";
import { ScrollReveal } from "@/components/MotionPrimitives";
import type { CommitteeRecord, DirectoryMember } from "@/lib/cmsTypes";

const emptySubscribe = () => () => {};

export function PreviousCommitteesSection({
  committees,
  members,
}: {
  committees: CommitteeRecord[];
  members: DirectoryMember[];
}) {
  const prefersReduced = useReducedMotion();
  const [selectedCommittee, setSelectedCommittee] = useState<CommitteeRecord | null>(null);
  const [padExpanded, setPadExpanded] = useState(false);
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const previousCommittees = committees.filter((c) => !c.isCurrent);

  useEffect(() => {
    if (!selectedCommittee) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (padExpanded) setPadExpanded(false);
        else setSelectedCommittee(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCommittee, padExpanded]);

  const selectedMembers = selectedCommittee
    ? members.filter(
        (m) =>
          m.committeeId === selectedCommittee.id ||
          (m.committeeTerm && m.committeeTerm === selectedCommittee.term && m.memberType !== "current_committee")
      )
    : [];

  return (
    <section
      id="previous-committees"
      aria-label="Previous Executive Committees Archive"
      className="scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-[#232935] via-[#13383b] to-[#063F38] py-16 lg:py-20 text-white"
    >
      <BrandWaveCorner position="top-right" variant="dark" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3">
            <History className="h-6 w-6 text-[#1ECAD3] mt-1 shrink-0" />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#5EEAD4]">
                Club Leadership Archive · 2017–2025
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold">
                Previous Executive Committees
              </h2>
              <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
                Select any past term below to view the official committee roster and published announcement records.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previousCommittees.map((committee) => {
            const rosterCount = members.filter(
              (m) =>
                m.committeeId === committee.id ||
                (m.committeeTerm === committee.term && m.memberType !== "current_committee")
            ).length;

            return (
              <button
                key={committee.id}
                type="button"
                onClick={() => {
                  setSelectedCommittee(committee);
                  setPadExpanded(false);
                }}
                className="group flex flex-col justify-between rounded-2xl border border-[#17595D]/70 bg-[#1b2430]/90 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1ECAD3] hover:bg-[#142a30] hover:shadow-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECAD3]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#5EEAD4]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#1ECAD3]" />
                      {committee.announcedDate || committee.term}
                    </span>
                    {committee.padImageUrl && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white">
                        <FileImage className="h-3 w-3 text-[#1ECAD3]" />
                        Official Pad
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-[family-name:var(--font-lexend)] text-lg font-bold text-white group-hover:text-[#5EEAD4] transition-colors">
                    {committee.title}
                  </h3>

                  {committee.description && (
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 line-clamp-2">
                      {committee.description}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                    <Users className="h-3.5 w-3.5 text-[#1ECAD3]" />
                    {rosterCount} listed member{rosterCount === 1 ? "" : "s"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1ECAD3] group-hover:translate-x-0.5 transition-transform">
                    <span>View Full Roster</span>
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Formal Full Committee Roster Modal Portaled to document.body (Zero Stacking-Context Bleed) */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {selectedCommittee && (
              <motion.div
                key="prev-committee-modal"
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.16 }}
                role="dialog"
                aria-modal="true"
                aria-label={selectedCommittee.title}
                onClick={() => {
                  setPadExpanded(false);
                  setSelectedCommittee(null);
                }}
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#081319]/90 p-4 sm:p-6 backdrop-blur-md"
              >
                <motion.div
                  initial={prefersReduced ? false : { scale: 0.96, y: 12 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { scale: 0.96, y: 10 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#CDE0DD]/30 bg-white text-[#232935] shadow-2xl"
                >
                  {/* Modal Header */}
                  <div className="flex items-start justify-between gap-4 border-b border-[#E7F1EF] bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-6 py-5 text-white">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-[#5EEAD4]">
                        {selectedCommittee.term}
                        {selectedCommittee.announcedDate ? ` · ${selectedCommittee.announcedDate}` : ""}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-lexend)] text-xl sm:text-2xl font-bold">
                        {selectedCommittee.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPadExpanded(false);
                        setSelectedCommittee(null);
                      }}
                      aria-label="Close committee roster"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Scrollable Formal Roster Body */}
                  <div className="overflow-y-auto bg-white p-6 space-y-6">
                    {selectedCommittee.description && (
                      <p className="text-sm leading-relaxed text-[#4A5A6A]">
                        {selectedCommittee.description}
                      </p>
                    )}

                    {selectedCommittee.padImageUrl && (
                      <div className="rounded-2xl border border-[#CDE0DD] bg-[#f8fbfa] p-3">
                        <div className="mb-2 flex items-center justify-between text-xs">
                          <span className="font-mono font-semibold text-[#17595D]">
                            Official Club Letterhead / Pad Record
                          </span>
                          <button
                            type="button"
                            onClick={() => setPadExpanded((p) => !p)}
                            className="font-semibold text-[#17595D] hover:underline cursor-pointer"
                          >
                            {padExpanded ? "Collapse" : "Expand Full View"}
                          </button>
                        </div>
                        <div
                          className={`relative w-full overflow-hidden rounded-xl bg-white ${
                            padExpanded ? "aspect-[3/4]" : "aspect-[16/9]"
                          }`}
                        >
                          <Image
                            src={selectedCommittee.padImageUrl}
                            alt={`${selectedCommittee.title} Official Pad`}
                            fill
                            sizes="(max-width: 768px) 100vw, 720px"
                            className="object-contain"
                          />
                        </div>
                      </div>
                    )}

                    {selectedMembers.length > 0 ? (
                      <div className="overflow-hidden rounded-2xl border border-[#CDE0DD]">
                        <div className="grid grid-cols-12 border-b border-[#CDE0DD] bg-[#E7F1EF]/70 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#17595D]">
                          <div className="col-span-2 sm:col-span-1">#</div>
                          <div className="col-span-5 sm:col-span-4">Name</div>
                          <div className="col-span-5 sm:col-span-4">Designation</div>
                          <div className="hidden sm:block sm:col-span-3 text-right">Dept / Session</div>
                        </div>
                        <div className="divide-y divide-[#E7F1EF] bg-white">
                          {selectedMembers.map((member, idx) => (
                            <div
                              key={member.id}
                              className="grid grid-cols-12 items-center px-4 py-3 text-xs sm:text-sm hover:bg-[#f8fbfa]"
                            >
                              <div className="col-span-2 sm:col-span-1 font-mono text-xs text-[#4A5A6A]">
                                {String(idx + 1).padStart(2, "0")}
                              </div>
                              <div className="col-span-5 sm:col-span-4 font-semibold text-[#232935] pr-2">
                                <span>{member.name}</span>
                                {(member.department || member.session) && (
                                  <span className="mt-0.5 block font-mono text-[10px] font-normal text-[#4A5A6A] sm:hidden">
                                    {[member.department, member.session].filter(Boolean).join(" · ")}
                                  </span>
                                )}
                              </div>
                              <div className="col-span-5 sm:col-span-4 text-[#17595D] font-medium pr-2">
                                {member.position}
                              </div>
                              <div className="hidden sm:flex sm:col-span-3 flex-wrap items-center justify-end gap-x-1.5 gap-y-0.5 text-right font-mono text-xs text-[#4A5A6A]">
                                {member.department && <span>{member.department}</span>}
                                {member.department && member.session && (
                                  <span className="text-slate-300">·</span>
                                )}
                                {member.session && (
                                  <span className="whitespace-nowrap">{member.session}</span>
                                )}
                                {!member.department && !member.session && <span>—</span>}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-[#CDE0DD] bg-[#f8fbfa] p-6 text-center text-sm text-[#4A5A6A]">
                        Full roster entries for this term can be uploaded directly from the Admin Control Panel.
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
