import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Handshake, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  CLUB_PARTNERS,
  COMPANY_PARTNERS,
  NOTABLE_SESSION_PARTNERS,
} from "@/data/partners";

export const metadata: Metadata = {
  title: "Collaborations & Partnerships",
  description:
    "Explore 50+ verified corporate, training, educational, and inter-university club collaborations powering GSTU Career Club programs.",
};

export default function PartnershipsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="50+ Collaborations · Industry & Academia"
        title="Corporate Allies &"
        accent="Club Partnerships"
        description="Building sustainable talent bridges with national corporations, EdTech innovators, global education advisors, and fellow university clubs since 2017."
        breadcrumb="Partnerships"
      />

      {/* Company & Institutional Collaborations */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center gap-3">
            <Building2 className="h-6 w-6 text-[#0f5c61]" />
            <div>
              <h2 className="font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#09121a]">
                Company &amp; Training Collaborations ({COMPANY_PARTNERS.length} Featured)
              </h2>
              <p className="text-sm text-slate-600">
                Verified logos and program collaborators recorded in GSTUCC official records.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {COMPANY_PARTNERS.map((p) => (
              <div
                key={p.id}
                className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-[#f6f9f9] p-5 text-center transition-all hover:border-[#0f5c61]/50 hover:bg-white hover:shadow-md"
              >
                <div className="relative h-20 w-full rounded-xl bg-white p-2 border border-slate-100">
                  <Image
                    src={p.logo}
                    alt={p.name}
                    fill
                    sizes="180px"
                    className="object-contain p-2"
                  />
                </div>
                <div className="mt-3">
                  <h3 className="font-[family-name:var(--font-lexend)] text-sm font-bold text-[#09121a]">
                    {p.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-mono text-[#0f5c61]">{p.category}</p>
                  <p className="mt-1 text-xs text-slate-600">{p.verifiedContext}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inter-University & Campus Club Collaborations */}
      <section className="bg-[#f6f9f9] py-16 lg:py-20 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center gap-3">
            <Users className="h-6 w-6 text-[#0f5c61]" />
            <div>
              <h2 className="font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#09121a]">
                University &amp; Campus Club Collaborations ({CLUB_PARTNERS.length} Featured)
              </h2>
              <p className="text-sm text-slate-600">
                Inter-university career clubs and GSTU sister campus societies partnering on joint summits and workshops.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {CLUB_PARTNERS.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-[#0f5c61]/50 hover:shadow-md"
              >
                <div className="relative h-16 w-16 shrink-0 rounded-xl bg-[#f6f9f9] p-1 border border-slate-100">
                  <Image
                    src={c.logo}
                    alt={c.name}
                    fill
                    sizes="64px"
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-lexend)] text-sm font-bold text-[#09121a]">
                    {c.name}
                  </h3>
                  <p className="text-[11px] font-mono text-[#0f5c61]">{c.category}</p>
                  <p className="mt-1 text-xs text-slate-600">{c.verifiedContext}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Session & Corporate Mentorship Collaborators */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-teal-500/25 bg-[#091219] p-8 sm:p-10 text-white">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-teal-300">
                  <Handshake className="h-4 w-4" />
                  <span>Extended Session &amp; Program Partners</span>
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold">
                  Industry Speakers, E-Learning &amp; National Organizations
                </h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {NOTABLE_SESSION_PARTNERS.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#17595D] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#063F38] transition-colors cursor-pointer"
                >
                  <span>Collaborate with GSTUCC</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/join"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1ECAD3]/60 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <span>Join with GSTUCC</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
