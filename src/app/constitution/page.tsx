"use client";

import React, { useState } from "react";
import { BookOpen, ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CONSTITUTION_ARTICLES } from "@/data/governance";
import { cn } from "@/lib/utils";

export default function ConstitutionPage() {
  const [openArticle, setOpenArticle] = useState<string>(CONSTITUTION_ARTICLES[0].number);

  return (
    <div>
      <PageHeader
        eyebrow="Club Governing Charter"
        title="The Constitution of"
        accent="GSTU Career Club"
        description="Structured digest of GSTU Career Club’s official Constitution (Preamble through Article 13), outlining club mission, wings, membership tiers, leadership, finances, and code of conduct."
        breadcrumb="Constitution"
      />

      <section className="bg-[#f6f9f9] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-[#0f5c61]" />
            <div>
              <h2 className="font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#09121a]">
                Constitution Articles (Preamble — Art. 13)
              </h2>
              <p className="text-sm text-slate-600">
                Select any article below to expand its constitutional clauses and organizational policies.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {CONSTITUTION_ARTICLES.map((art) => {
              const isOpen = openArticle === art.number;
              return (
                <div
                  key={art.number}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenArticle(isOpen ? "" : art.number)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-teal-50/40 cursor-pointer"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f5c61]">
                        {art.number}
                      </span>
                      <h3 className="mt-0.5 font-[family-name:var(--font-lexend)] text-lg font-bold text-[#09121a]">
                        {art.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">{art.summary}</p>
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#0f5c61] transition-transform duration-200",
                        isOpen ? "rotate-180" : ""
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-[#fafdfd] p-5 space-y-4">
                      {art.clauses.map((cl) => (
                        <div key={cl.heading}>
                          <h4 className="font-[family-name:var(--font-lexend)] text-sm font-bold text-[#0f5c61]">
                            {cl.heading}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-slate-700">{cl.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
