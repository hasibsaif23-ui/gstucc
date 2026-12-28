"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { MANDATORY_STATS, StatMetric } from "@/data/organization";
import { useCms } from "@/components/CmsProvider";

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const duration = reduced ? 0 : 620;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = duration === 0 ? 1 : Math.min(1, (now - start) / duration);
      // Crisp exponential ease-out for fast, energetic counter completion
      const eased = elapsed === 1 ? 1 : 1 - Math.pow(2, -10 * elapsed);
      setDisplay(Math.round(target * eased));
      if (elapsed < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

import {
  BrandCrestWatermark,
  BrandGrowthArrow,
  BrandWaveCorner,
} from "@/components/BrandMotifs";
import {
  ParallaxBrandLayer,
  ScrollReveal,
  SpotlightCard,
} from "@/components/MotionPrimitives";

export function AnimatedCounters() {
  const { settings } = useCms();
  const stats = settings.stats.length > 0 ? settings.stats : MANDATORY_STATS;
  const header = settings.statsHeader;

  return (
    <section
      aria-label="GSTU Career Club Impact Metrics"
      className="relative overflow-hidden bg-gradient-to-br from-[#232935] via-[#13383b] to-[#063F38] py-20 text-white"
    >
      <div className="bg-brand-dots-dark pointer-events-none absolute inset-0 opacity-50" />
      <BrandWaveCorner position="top-right" variant="dark" />
      <ParallaxBrandLayer offset={16} className="pointer-events-none absolute -left-16 bottom-4">
        <BrandCrestWatermark className="relative h-72 w-72 opacity-[0.06]" />
      </ParallaxBrandLayer>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#1ECAD3]">
              {header.eyebrow}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {header.title} <span className="text-[#1ECAD3]">{header.titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-200/90">
            {header.subtitle}
          </p>
        </ScrollReveal>

        {/* Hairline 4-Column Dark Impact Band styled in GSTUCC Deep Navy & Primary Teal */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#17595D]/60 bg-[#17595D]/40 sm:grid-cols-2 lg:grid-cols-4 shadow-2xl">
          {stats.map((stat: StatMetric) => (
            <SpotlightCard
              key={stat.id}
              dark
              className="group flex flex-col justify-between bg-[#1b2430]/95 p-7 sm:p-8 transition-colors duration-200 hover:bg-[#063F38]/90"
            >
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-widest text-[#1ECAD3]">
                  {stat.code}
                </span>
                <BrandGrowthArrow className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" variant="dark" />
              </div>

              <div className="relative z-10 my-6">
                <div className="font-[family-name:var(--font-lexend)] text-4xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_6px_20px_rgba(30,202,211,0.2)]">
                  <AnimatedNumber target={stat.numericTarget} suffix={stat.suffix} />
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-lexend)] text-base font-semibold text-[#E7F1EF]">
                  {stat.label}
                </h3>
              </div>

              <p className="relative z-10 text-xs leading-relaxed text-slate-300/90">{stat.caption}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
