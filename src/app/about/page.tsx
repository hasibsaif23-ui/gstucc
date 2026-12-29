import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Landmark, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ScrollTimeline } from "@/components/ScrollTimeline";
import { BrandDiamondDivider, BrandDotGrid4x4, BrandWaveCorner } from "@/components/BrandMotifs";
import { ScrollReveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { getLiveCmsData } from "@/lib/cms";

export const metadata: Metadata = {
  title: "About GSTUCC & GSTU",
  description:
    "Explore GSTU Career Club’s story since April 19, 2017, our vision and mission, our founding members, and an overview of Gopalganj Science & Technology University (GSTU).",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About GSTU Career Club (GSTUCC) & GSTU",
    description:
      "History, mission, vision, founding members, and milestones of GSTU Career Club at Gopalganj Science and Technology University since 2017.",
    url: "/about",
  },
};

export default async function AboutPage() {
  const { settings, founders } = await getLiveCmsData();
  const timelineEntries = settings.about.milestones.map((m) => ({
    id: m.id,
    date: m.date,
    badge: m.tag,
    title: m.title,
    description: m.description,
  }));

  return (
    <div>
      <PageHeader
        eyebrow="Est. April 19, 2017 · Join & Grow With Us"
        title="About GSTU Career Club"
        accent="& Our Roots"
        description="Get to know how GSTU Career Club began, what drives our six wings, who started it all, and the university campus we proudly call home."
        breadcrumb="About"
      />

      {/* PART 1: ABOUT GSTU CAREER CLUB */}
      <section className="relative bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <ScrollReveal className="min-w-0 lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E7F1EF] border border-[#CDE0DD] px-3.5 py-1 text-xs font-mono text-[#17595D]">
                <Sparkles className="h-4 w-4" />
                <span>Part 01 · About GSTU Career Club (GSTUCC)</span>
              </div>

              <h2 className="font-[family-name:var(--font-lexend)] text-3xl font-bold text-[#232935]">
                Helping Students Build Career-Ready Futures
              </h2>
              <p className="text-base leading-relaxed text-[#4A5A6A]">
                {settings.about.aboutText}
              </p>

              <div className="rounded-2xl border border-[#CDE0DD] bg-[#E7F1EF]/55 p-6">
                <h3 className="font-[family-name:var(--font-lexend)] text-lg font-bold text-[#232935]">
                  Our Vision
                </h3>
                <p className="mt-2 font-[family-name:var(--font-eb-garamond)] text-lg italic leading-relaxed text-[#17595D]">
                  &ldquo;{settings.about.visionQuote}&rdquo;
                </p>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-lexend)] text-lg font-bold text-[#232935] mb-3">
                  Core Mission Objectives
                </h3>
                <ul className="space-y-2.5">
                  {settings.about.missionPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#232935]">
                      <CheckCircle2 className="h-4 w-4 text-[#17595D] mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="min-w-0 lg:col-span-6 space-y-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-[#CDE0DD] shadow-lg">
                <Image
                  src={settings.about.aboutPhoto || "/images/events/club_banner_group.webp"}
                  alt="GSTU Career Club members and leaders together"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-[#CDE0DD] bg-[#E7F1EF]/45 p-6 space-y-3">
                <BrandDotGrid4x4 className="top-4 right-4 h-10 w-10 opacity-45" variant="light" />
                <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
                  Specialized Club Schools &amp; Wings
                </h3>
                <p className="text-sm text-[#4A5A6A]">
                  GSTU Career Club runs focused wings including the <strong className="text-[#232935]">School of Entrepreneurship Development</strong>, <strong className="text-[#232935]">School of Research &amp; Publications</strong>, and <strong className="text-[#232935]">School of Spoken English</strong>, alongside our Debating, Public Speaking, and Cultural &amp; Wellbeing teams.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {settings.about.principles.map((p) => (
                    <span
                      key={p}
                      className="rounded-lg border border-[#CDE0DD] bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#17595D]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Club Historical Lineage Scroll Timeline (2017-2027) */}
      <section className="bg-[#E7F1EF]/55 py-20 border-y border-[#CDE0DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
              Nine Years of Club Growth
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold text-[#232935]">
              From 2017 Founding to 2027 Vision
            </h2>
            <BrandDiamondDivider className="mt-4" variant="light" />
          </ScrollReveal>
          <ScrollTimeline entries={timelineEntries} />
        </div>
      </section>

      {/* Founding Body */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
              Founding Heritage · Founded April 19, 2017
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#232935]">
              Founding Adviser &amp; Founding Body
            </h2>
          </ScrollReveal>

          <StaggerGrid className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {founders.map((founder) => (
              <StaggerItem key={`${founder.title}-${founder.name}`}>
                <div className="rounded-xl border border-[#CDE0DD] bg-[#E7F1EF]/40 p-4 transition-colors hover:border-[#17595D] hover:bg-white">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#17595D]">
                    {founder.title}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
                    {founder.name}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* PART 2: ABOUT GSTU (Isolated Strictly Here Per Request) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#232935] via-[#13383b] to-[#063F38] py-20 text-white">
        <BrandWaveCorner position="top-right" variant="dark" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <ScrollReveal className="min-w-0 lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1ECAD3]/35 bg-[#063F38]/70 px-3.5 py-1 text-xs font-mono text-[#5EEAD4]">
                <Landmark className="h-4 w-4 text-[#1ECAD3]" />
                <span>Part 02 · About GSTU</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white p-1">
                  <Image
                    src={settings.about.gstuSealImage}
                    alt="Gopalganj Science and Technology University Seal"
                    fill
                    loading="eager"
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <h2 className="font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-white">
                    {settings.about.gstuTitle}
                  </h2>
                  <p className="font-mono text-xs text-[#5EEAD4]">
                    Established {settings.about.gstuEstablished} · {settings.about.gstuCampusArea} · {settings.about.gstuLocation}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-200/90">
                {settings.about.gstuParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="min-w-0 lg:col-span-6">
              <div className="relative aspect-[16/12] overflow-hidden rounded-3xl border border-[#1ECAD3]/30 shadow-2xl">
                <Image
                  src={settings.about.gstuCampusImage}
                  alt="Gopalganj Science and Technology University Campus"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
