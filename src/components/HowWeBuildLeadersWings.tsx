"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Globe,
  Mic2,
  Rocket,
  Sparkles,
} from "lucide-react";
import { CLUB_WINGS, WingInfo } from "@/data/organization";
import { BrandOrbitalArc, BrandWaveCorner } from "@/components/BrandMotifs";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { useCms } from "@/components/CmsProvider";
import { cn } from "@/lib/utils";

interface WingVisualConfig {
  image: string;
  captionBadge: string;
  photoAlt: string;
  icon: React.ComponentType<{ className?: string }>;
}

const WING_MEDIA: Record<string, WingVisualConfig> = {
  "W.01": {
    image: "/images/events/event_entrepreneurship_fair_2026.webp",
    captionBadge: "GSTUCC First-Ever Entrepreneurship Fair 2026",
    photoAlt: "Faculty advisors and student entrepreneurs showcasing ventures at the Entrepreneurship Fair 2026",
    icon: Rocket,
  },
  "W.02": {
    image: "/images/events/poster_ielts_spoken_english.webp",
    captionBadge: "Spoken English Offline Practice Lab & Weekly Communication Sessions",
    photoAlt: "Members practicing conversational English fluency in an outdoor peer circle on campus",
    icon: Mic2,
  },
  "W.03": {
    image: "/images/hero_highlights/fb_2025_blockchain_cert.webp",
    captionBadge: "Technical & Research Cohort — Certificate Ceremony",
    photoAlt: "Participants holding workshop completion certificates in a GSTUCC seminar room",
    icon: BookOpen,
  },
  "W.04": {
    image: "/images/events/event_fpc_2026.webp",
    captionBadge: "Freshers’ Presentation Competition 2.0 & 3.0",
    photoAlt: "Adjudication panel, finalists, and organizing members at the presentation championship",
    icon: Briefcase,
  },
  "W.05": {
    image: "/images/events/event_student_wellbeing.webp",
    captionBadge: "Adapting to the New Environment & Student Well-Being Session",
    photoAlt: "Full classroom dialogue on student transition resilience and personal mental wellbeing",
    icon: Sparkles,
  },
  "W.06": {
    image: "/images/events/event_industry_academia_2026.webp",
    captionBadge: "Industry-Academia Collaboration Conference 2026",
    photoAlt: "Corporate HR leaders, alumni mentors, and club leadership at Industry-Academia Conference 2026",
    icon: Globe,
  },
};

export function HowWeBuildLeadersWings() {
  const { settings } = useCms();
  const wingsList =
    settings.wingsSection.wings.length > 0 ? settings.wingsSection.wings : CLUB_WINGS;
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      wingsList.length - 1,
      Math.max(0, Math.floor(latest * wingsList.length))
    );
    setActiveIndex(idx);
  });

  const activeWing: WingInfo & { image?: string; captionBadge?: string } =
    wingsList[activeIndex] ?? wingsList[0];
  const baseMedia = WING_MEDIA[activeWing.code] ?? WING_MEDIA["W.01"];
  const activeMedia = {
    ...baseMedia,
    image: activeWing.image || baseMedia.image,
    captionBadge: activeWing.captionBadge || baseMedia.captionBadge,
  };

  return (
    <section
      ref={containerRef}
      id="wings"
      aria-label="How GSTU Career Club Builds Leaders Through Six Wings"
      className="scroll-mt-28 relative bg-white py-20 lg:py-24 border-y border-[#CDE0DD]"
    >
      <BrandWaveCorner position="top-right" variant="light" />
      <BrandOrbitalArc className="bottom-8 left-6 h-32 w-32 opacity-75 hidden xl:block" variant="light" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Merged Heading uniting Core Strategy & Constitutional Six Wings */}
        <ScrollReveal className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
              {settings.wingsSection.eyebrow}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight text-[#232935]">
              {settings.wingsSection.headingPrefix}{" "}
              <span className="font-[family-name:var(--font-eb-garamond)] italic font-normal text-[#17595D]">
                {settings.wingsSection.headingItalic}
              </span>{" "}
              {settings.wingsSection.headingSuffix}
            </h2>
          </div>

          <Link
            href="/about"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#17595D] hover:text-[#063F38] transition-colors cursor-pointer shrink-0"
          >
            <span>See Full Wing Structure</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Interactive Six-Wing Narrative Cards */}
          <div className="min-w-0 space-y-3.5 lg:col-span-5">
            {wingsList.map((wing, i) => {
              const visual = WING_MEDIA[wing.code] ?? WING_MEDIA["W.01"];
              const Icon = visual.icon;
              const isActive = i === activeIndex;

              return (
                <button
                  key={wing.code}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={cn(
                    "group relative w-full text-left overflow-hidden rounded-2xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer",
                    isActive
                      ? "border-[#17595D] bg-[#E7F1EF] shadow-md"
                      : "border-[#CDE0DD] bg-white hover:border-[#17595D]/55 hover:bg-[#E7F1EF]/35"
                  )}
                >
                  <div
                    className={cn(
                      "absolute inset-y-0 left-0 w-1 transition-opacity",
                      isActive ? "bg-[#17595D] opacity-100" : "bg-[#17595D]/40 opacity-0 group-hover:opacity-70"
                    )}
                  />

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold tracking-widest text-[#17595D]">
                        {wing.code}
                      </span>
                      <span className="rounded-full bg-white/90 border border-[#CDE0DD] px-2.5 py-0.5 text-[10px] font-semibold text-[#17595D]">
                        {wing.status}
                      </span>
                    </div>
                    <Icon
                      className={cn(
                        "h-4 w-4 transition-colors",
                        isActive ? "text-[#17595D]" : "text-slate-400 group-hover:text-[#17595D]"
                      )}
                    />
                  </div>

                  <h3 className="mt-2 font-[family-name:var(--font-lexend)] text-base sm:text-lg font-bold text-[#232935]">
                    {wing.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4A5A6A]">
                    {wing.focus}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Pinned Photo Stage Illustrating Each Wing in Action */}
          <div className="min-w-0 lg:col-span-7 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-[#CDE0DD] bg-[#063F38] shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#232935]">
                {wingsList.map((wing, i) => {
                  const baseVis = WING_MEDIA[wing.code] ?? WING_MEDIA["W.01"];
                  const customImg =
                    "image" in wing && typeof wing.image === "string" && wing.image.trim()
                      ? wing.image
                      : baseVis.image;
                  const visual = {
                    ...baseVis,
                    image: customImg,
                  };
                  return (
                    <motion.div
                      key={wing.code}
                      initial={false}
                      animate={{
                        opacity: i === activeIndex ? 1 : 0,
                        scale: i === activeIndex ? 1 : 1.03,
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="absolute inset-0"
                      style={{ pointerEvents: i === activeIndex ? "auto" : "none" }}
                    >
                      <Image
                        src={visual.image}
                        alt={visual.photoAlt}
                        fill
                        loading="eager"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#063F38] via-[#063F38]/25 to-transparent" />
                    </motion.div>
                  );
                })}

                {/* Top Wing Badge */}
                <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#1ECAD3]/40 bg-[#063F38]/85 px-3.5 py-1 backdrop-blur-md">
                  <span className="font-mono text-xs font-bold text-[#1ECAD3]">{activeWing.code}</span>
                  <span className="h-3 w-px bg-white/25" />
                  <span className="text-xs font-medium text-white">{activeWing.status}</span>
                </div>

                {/* Bottom Overlay Caption */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#101c24]/85 px-4 py-3 text-white backdrop-blur-md">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#1ECAD3]">
                      {activeWing.sourceLabel}
                    </p>
                    <p className="mt-0.5 font-[family-name:var(--font-lexend)] text-sm font-semibold">
                      {activeMedia.captionBadge}
                    </p>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {wingsList.map((w, idx) => (
                      <button
                        key={`wing-dot-${w.code}`}
                        type="button"
                        aria-label={`View ${w.name}`}
                        onClick={() => setActiveIndex(idx)}
                        className="inline-flex h-8 min-w-[20px] items-center justify-center px-1 cursor-pointer"
                      >
                        <span
                          className={cn(
                            "block h-2 rounded-full transition-all",
                            idx === activeIndex ? "w-6 bg-[#1ECAD3]" : "w-2 bg-white/35 hover:bg-white/65"
                          )}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Wing Explanation & Key Initiatives Panel underneath Photo */}
              <div className="border-t border-white/10 bg-gradient-to-br from-[#063F38] to-[#232935] p-6 text-white">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="font-[family-name:var(--font-lexend)] text-lg font-bold text-white">
                      {activeWing.name}
                    </h4>
                    <p className="mt-1 text-sm text-[#E7F1EF]/90">{activeWing.focus}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeWing.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1ECAD3]/35 bg-[#17595D]/60 px-3 py-1 text-xs font-medium text-[#E7F1EF]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1ECAD3]" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
