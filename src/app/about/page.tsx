import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Landmark, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ScrollTimeline } from "@/components/ScrollTimeline";
import {
  ABOUT_GSTU_INFO,
  CLUB_HISTORY_MILESTONES,
  CLUB_IDENTITY,
  CLUB_MISSION_POINTS,
  CLUB_PRINCIPLES,
} from "@/data/organization";
import { FOUNDING_BODY } from "@/data/committee";

export const metadata: Metadata = {
  title: "About GSTUCC & GSTU",
  description:
    "Explore GSTU Career Club’s founding story since April 19, 2017, mission & vision, Founding Body, and a dedicated overview of Gopalganj Science & Technology University (GSTU).",
};

export default function AboutPage() {
  const timelineEntries = CLUB_HISTORY_MILESTONES.map((m) => ({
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
        description="Dedicated overview of GSTU Career Club’s mission, programs, founding pioneers, and the university environment in which the club was born."
        breadcrumb="About"
      />

      {/* PART 1: ABOUT GSTU CAREER CLUB */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200 px-3.5 py-1 text-xs font-mono text-[#0f5c61]">
                <Sparkles className="h-4 w-4" />
                <span>Part 01 · About GSTU Career Club (GSTUCC)</span>
              </div>

              <h2 className="font-[family-name:var(--font-lexend)] text-3xl font-bold text-[#09121a]">
                Empowering Career-Ready Student Leaders
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                {CLUB_IDENTITY.aboutText}
              </p>

              <div className="rounded-2xl border border-[#d7e3e3] bg-[#f6f9f9] p-6">
                <h3 className="font-[family-name:var(--font-lexend)] text-lg font-bold text-[#09121a]">
                  Constitutional Vision (Article 2.02)
                </h3>
                <p className="mt-2 font-[family-name:var(--font-eb-garamond)] text-lg italic leading-relaxed text-[#0f5c61]">
                  &ldquo;To develop skilled, confident, ethical and career-ready graduates capable of contributing effectively to the professional and socio-economic development of Bangladesh.&rdquo;
                </p>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-lexend)] text-lg font-bold text-[#09121a] mb-3">
                  Core Mission Objectives (Article 2.03)
                </h3>
                <ul className="space-y-2.5">
                  {CLUB_MISSION_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-[#0f5c61] mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6 space-y-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <Image
                  src="/images/events/club_banner_group.webp"
                  alt="GSTU Career Club members and leaders together"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#f6f9f9] p-6 space-y-3">
                <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#09121a]">
                  Specialized Club Schools &amp; Wings
                </h3>
                <p className="text-sm text-slate-600">
                  GSTUCC operates specialized wings including the <strong className="text-[#09121a]">School of Entrepreneurship Development</strong>, <strong className="text-[#09121a]">School of Research &amp; Publications</strong>, and <strong className="text-[#09121a]">School of Spoken English</strong>, alongside Debating, Public Speaking, and Cultural Wellbeing teams.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {CLUB_PRINCIPLES.map((p) => (
                    <span
                      key={p}
                      className="rounded-lg bg-[#0f5c61]/10 px-3 py-1.5 font-mono text-xs font-semibold text-[#0f5c61]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Club Historical Lineage Scroll Timeline (2017-2027) */}
      <section className="bg-[#f6f9f9] py-20 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#0f5c61]">
              Nine Years of Club Growth
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold text-[#09121a]">
              From 2017 Founding to 2027 Vision
            </h2>
          </div>
          <ScrollTimeline entries={timelineEntries} />
        </div>
      </section>

      {/* Founding Body */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#0f5c61]">
              Constitution Article 2.01 · Pioneers of April 19, 2017
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#09121a]">
              Founding Adviser &amp; Founding Body
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {FOUNDING_BODY.map((founder) => (
              <div
                key={`${founder.title}-${founder.name}`}
                className="rounded-xl border border-slate-200 bg-[#f6f9f9] p-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#0f5c61]">
                  {founder.title}
                </p>
                <p className="mt-1 font-[family-name:var(--font-lexend)] text-base font-bold text-[#09121a]">
                  {founder.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PART 2: ABOUT GSTU (Isolated Strictly Here Per Request) */}
      <section className="bg-[#091219] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/35 bg-teal-950/60 px-3.5 py-1 text-xs font-mono text-teal-200">
                <Landmark className="h-4 w-4 text-teal-300" />
                <span>Part 02 · About GSTU</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white p-1">
                  <Image
                    src={ABOUT_GSTU_INFO.sealImage}
                    alt="Gopalganj Science and Technology University Seal"
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <h2 className="font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-white">
                    {ABOUT_GSTU_INFO.title}
                  </h2>
                  <p className="font-mono text-xs text-teal-300">
                    Established {ABOUT_GSTU_INFO.established} · {ABOUT_GSTU_INFO.campusArea} · {ABOUT_GSTU_INFO.location}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {ABOUT_GSTU_INFO.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="relative aspect-[16/12] overflow-hidden rounded-3xl border border-teal-500/30 shadow-2xl">
                <Image
                  src={ABOUT_GSTU_INFO.campusImage}
                  alt="Gopalganj Science and Technology University Campus"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
