"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Briefcase, Compass, Mic2, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  {
    code: "ACT.01",
    eyebrow: "Career & Corporate Readiness",
    title: "Connecting Talents with Industry Reality",
    body: "Through corporate seminars, HR-led CV clinics, interview preparation, and industry conferences, GSTU Career Club prepares students to enter the competitive job market with confidence.",
    image: "/images/events/event_industry_academia_2026.webp",
    badge: "Industry-Academia Collaboration Conference 2026",
    icon: Briefcase,
  },
  {
    code: "ACT.02",
    eyebrow: "Entrepreneurship & Case Innovation",
    title: "From Classroom Ideas to Real Ventures",
    body: "Through our School of Entrepreneurship Development, student founders pitch startups at the Entrepreneurship Fair 2026 and tackle live business problems in Reformer 1.0.",
    image: "/images/events/event_entrepreneurship_fair_2026.webp",
    badge: "First-Ever Entrepreneurship Fair 2026",
    icon: Rocket,
  },
  {
    code: "ACT.03",
    eyebrow: "Public Speaking & Skill Labs",
    title: "Communication Mastery & Podium Presence",
    body: "Freshers’ Presentation Competitions 2.0 & 3.0, Spoken English weekly sessions, Parliamentary Debate workshops, Excel, and AI Literacy 101 forge articulate graduates.",
    image: "/images/events/event_fpc_2026.webp",
    badge: "Freshers’ Presentation Competition 2.0 & 3.0",
    icon: Mic2,
  },
  {
    code: "ACT.04",
    eyebrow: "Structured Community & Mentorship",
    title: "5,000+ Members · 3,000+ Alumni Strong",
    body: "Built on integrity, teamwork, and inclusivity since April 19, 2017—uniting general members, executive wings, faculty advisors, and accomplished alumni.",
    image: "/images/events/club_banner_group.webp",
    badge: "GSTU Career Club — Join and Grow with Us",
    icon: Compass,
  },
];

export function AppleScrollShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(CHAPTERS.length - 1, Math.max(0, Math.floor(latest * CHAPTERS.length)));
    setActiveIndex(idx);
  });

  return (
    <section
      ref={containerRef}
      aria-label="What GSTU Career Club Does"
      className="relative bg-white py-20 lg:py-28 border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
            What We Do · Core Pillars
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight text-[#232935]">
            How GSTU Career Club{" "}
            <span className="font-[family-name:var(--font-eb-garamond)] italic font-normal text-[#17595D]">
              Builds Leaders
            </span>
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Chapters */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            {CHAPTERS.map((ch, i) => {
              const Icon = ch.icon;
              const isActive = i === activeIndex;
              return (
                <button
                  key={ch.code}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "w-full text-left rounded-2xl border p-6 transition-all duration-300 cursor-pointer",
                    isActive
                      ? "border-[#17595D] bg-[#E7F1EF] shadow-md"
                      : "border-[#CDE0DD] bg-white opacity-85 hover:opacity-100 hover:border-[#17595D]/50"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-widest text-[#17595D]">
                      {ch.code} · {ch.eyebrow}
                    </span>
                    <Icon className={cn("h-4 w-4", isActive ? "text-[#17595D]" : "text-slate-400")} />
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-lexend)] text-lg font-bold text-[#232935]">
                    {ch.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A6A]">{ch.body}</p>
                </button>
              );
            })}
          </div>

          {/* Right Pinned Visual Stage */}
          <div className="min-w-0 lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-[#CDE0DD] bg-[#232935] shadow-2xl">
              {CHAPTERS.map((ch, i) => (
                <motion.div
                  key={ch.code}
                  initial={false}
                  animate={{
                    opacity: i === activeIndex ? 1 : 0,
                    scale: i === activeIndex ? 1 : 1.04,
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="absolute inset-0"
                  style={{ pointerEvents: i === activeIndex ? "auto" : "none" }}
                >
                  <Image
                    src={ch.image}
                    alt={ch.badge}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#063F38]/90 via-transparent to-transparent" />
                </motion.div>
              ))}

              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between rounded-2xl border border-white/15 bg-[#232935]/85 px-4 py-3 text-white backdrop-blur-md">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#1ECAD3]">
                    {CHAPTERS[activeIndex].code}
                  </p>
                  <p className="text-sm font-semibold">{CHAPTERS[activeIndex].badge}</p>
                </div>
                <div className="flex gap-1.5">
                  {CHAPTERS.map((ch, idx) => (
                    <button
                      key={`dot-${ch.code}`}
                      type="button"
                      aria-label={`View ${ch.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "h-2 rounded-full transition-all cursor-pointer",
                        idx === activeIndex ? "w-6 bg-[#1ECAD3]" : "w-2 bg-white/30 hover:bg-white/60"
                      )}
                    />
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
