"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { CONSTITUTION_ARTICLES } from "@/data/governance";
import { cn } from "@/lib/utils";

export default function ConstitutionPage() {
  const prefersReduced = useReducedMotion();
  const [openArticle, setOpenArticle] = useState<string>(CONSTITUTION_ARTICLES[0].number);

  return (
    <div>
      <PageHeader
        eyebrow="Club Governing Charter"
        title="The Constitution of"
        accent="GSTU Career Club"
        description="Read the official Constitution of GSTU Career Club (Preamble through Article 13), covering our purpose, specialized wings, membership, leadership, finances, and code of conduct."
        breadcrumb="Constitution"
      />

      <section className="bg-[#E7F1EF]/55 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-8 flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-[#17595D]" />
            <div>
              <h2 className="font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#232935]">
                Constitution Articles (Preamble — Art. 13)
              </h2>
              <p className="text-sm text-[#4A5A6A]">
                Select any article below to read its clauses and club guidelines.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-3">
            {CONSTITUTION_ARTICLES.map((art) => {
              const isOpen = openArticle === art.number;
              return (
                <div
                  key={art.number}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-white shadow-xs transition-colors",
                    isOpen ? "border-[#17595D]" : "border-[#CDE0DD]"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenArticle(isOpen ? "" : art.number)}
                    className="flex w-full min-h-[64px] items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-[#E7F1EF]/45 cursor-pointer"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#17595D]">
                        {art.number}
                      </span>
                      <h3 className="mt-0.5 font-[family-name:var(--font-lexend)] text-lg font-bold text-[#232935]">
                        {art.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#4A5A6A]">{art.summary}</p>
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#17595D] transition-transform duration-200",
                        isOpen ? "rotate-180" : ""
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`${art.number}-body`}
                        initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#E7F1EF] bg-[#f7fbfa] p-5 space-y-4">
                          {art.clauses.map((cl) => (
                            <div key={cl.heading}>
                              <h4 className="font-[family-name:var(--font-lexend)] text-sm font-bold text-[#17595D]">
                                {cl.heading}
                              </h4>
                              <p className="mt-1 text-sm leading-relaxed text-[#232935]">{cl.text}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
