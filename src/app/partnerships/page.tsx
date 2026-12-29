import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Handshake, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { BrandDotGrid4x4, BrandWaveCorner } from "@/components/BrandMotifs";
import { ScrollReveal, SpotlightCard } from "@/components/MotionPrimitives";
import { getLiveCmsData } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Collaborations & Partnerships",
  description:
    "Explore 50+ corporate, training, educational, and inter-university club collaborations supporting GSTU Career Club (GSTUCC) programs at GSTU.",
  alternates: { canonical: "/partnerships" },
  openGraph: {
    title: "Corporate & Club Collaborations | GSTU Career Club (GSTUCC)",
    description:
      "50+ corporate recruiters, training partners, and inter-university clubs collaborating with GSTU Career Club.",
    url: "/partnerships",
  },
};

export default async function PartnershipsPage() {
  const { settings } = await getLiveCmsData();
  const companies = settings.partners.companies;
  const clubs = settings.partners.clubs;
  const notableSessionPartners = settings.partners.notableSessionPartners;
  return (
    <div>
      <PageHeader
        eyebrow="50+ Collaborations · Industry & Campus"
        title="Corporate Allies &"
        accent="Club Partnerships"
        description="Working alongside national employers, training platforms, higher-study advisors, and fellow university clubs to bring real opportunities to students since 2017."
        breadcrumb="Partnerships"
      />

      {/* Company & Institutional Collaborations */}
      <section className="relative bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 flex items-center gap-3">
            <Building2 className="h-6 w-6 text-[#17595D]" />
            <div>
              <h2 className="font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#232935]">
                Company &amp; Training Collaborations ({companies.length} Featured)
              </h2>
              <p className="text-sm text-[#4A5A6A]">
                Companies and skill platforms partnering with GSTU Career Club on workshops, fairs, and career talks.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {companies.map((p) => (
              <SpotlightCard
                key={p.id}
                className="flex flex-col items-center justify-between rounded-2xl border border-[#CDE0DD] bg-[#E7F1EF]/35 p-5 text-center transition-all hover:-translate-y-0.5 hover:border-[#17595D] hover:bg-white hover:shadow-md"
              >
                <div className="relative z-10 h-20 w-full rounded-xl bg-white p-2 border border-[#E7F1EF]">
                  <Image
                    src={p.logo}
                    alt={p.name}
                    fill
                    sizes="180px"
                    className="object-contain p-2"
                  />
                </div>
                <div className="relative z-10 mt-3">
                  <h3 className="font-[family-name:var(--font-lexend)] text-sm font-bold text-[#232935]">
                    {p.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-mono text-[#17595D]">{p.category}</p>
                  <p className="mt-1 text-xs text-[#4A5A6A]">{p.verifiedContext}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Inter-University & Campus Club Collaborations */}
      <section className="relative overflow-hidden bg-[#E7F1EF]/55 py-16 lg:py-20 border-y border-[#CDE0DD]">
        <BrandDotGrid4x4 className="top-8 right-8 h-12 w-12 opacity-45 hidden sm:block" variant="light" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 flex items-center gap-3">
            <Users className="h-6 w-6 text-[#17595D]" />
            <div>
              <h2 className="font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#232935]">
                University &amp; Campus Club Collaborations ({clubs.length} Featured)
              </h2>
              <p className="text-sm text-[#4A5A6A]">
                Inter-university career clubs and GSTU sister societies collaborating on joint summits and workshops.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {clubs.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-4 rounded-2xl border border-[#CDE0DD] bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#17595D] hover:shadow-md"
              >
                <div className="relative h-16 w-16 shrink-0 rounded-xl bg-[#E7F1EF]/45 p-1 border border-[#E7F1EF]">
                  <Image
                    src={c.logo}
                    alt={c.name}
                    fill
                    sizes="64px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-lexend)] text-sm font-bold text-[#232935]">
                    {c.name}
                  </h3>
                  <p className="text-[11px] font-mono text-[#17595D]">{c.category}</p>
                  <p className="mt-1 text-xs text-[#4A5A6A]">{c.verifiedContext}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Session & Corporate Mentorship Collaborators */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#17595D]/50 bg-gradient-to-br from-[#232935] via-[#13383b] to-[#063F38] p-8 sm:p-10 text-white">
            <BrandWaveCorner position="top-right" variant="dark" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#5EEAD4]">
                  <Handshake className="h-4 w-4 text-[#1ECAD3]" />
                  <span>Guest Speakers &amp; Program Partners</span>
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold">
                  Industry Speakers, E-Learning &amp; National Organizations
                </h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {notableSessionPartners.map((item) => (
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
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#17595D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#063F38] transition-colors cursor-pointer"
                >
                  <span>Collaborate with GSTUCC</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/join"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#1ECAD3]/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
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
