"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HeroGroupPhoto {
  id: string;
  year: string;
  date: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
}

export function HeroPhotoShowcase({ items }: { items: HeroGroupPhoto[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = items.length;
  const current = items[active] ?? items[0];

  useEffect(() => {
    if (paused || count <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % count);
    }, 3800);
    return () => clearInterval(timer);
  }, [paused, count]);

  if (!current) return null;

  const goPrev = () => setActive((prev) => (prev - 1 + count) % count);
  const goNext = () => setActive((prev) => (prev + 1) % count);

  return (
    <div
      className="relative flex flex-col w-full min-w-0 max-w-full overflow-hidden rounded-3xl border border-teal-500/30 bg-[#081118] shadow-[0_24px_80px_-20px_rgba(15,92,97,0.5)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top HUD Pills */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#091219]/85 px-3 py-1 text-[10px] sm:text-[11px] font-mono text-teal-200 backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-teal-400 shrink-0" />
          <span>
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")} · 2017–2026 Highlights
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous program photo"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#091219]/85 text-white hover:border-teal-400 hover:bg-[#0f5c61] transition-colors backdrop-blur-md cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#091219]/85 text-teal-300 hover:border-teal-400 hover:bg-[#0f5c61] hover:text-white transition-colors backdrop-blur-md cursor-pointer"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next program photo"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#091219]/85 text-white hover:border-teal-400 hover:bg-[#0f5c61] transition-colors backdrop-blur-md cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Auto-Scrolling Photo Frame matching uploaded reference aesthetic */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#060d13]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={current.id}
            initial={{ x: 48, opacity: 0, scale: 1.03 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: -48, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={current.image}
              alt={`${current.title} — ${current.date}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091219]/85 via-[#091219]/15 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Bottom Floating Dark Glass Bar with Progress Dots */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 z-20 rounded-2xl border border-white/15 bg-[#091219]/90 px-4 py-3 text-white shadow-xl backdrop-blur-md">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/events" className="group min-w-0 flex-1 cursor-pointer">
              <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-teal-300">
                <Calendar className="h-3 w-3 shrink-0" />
                <span>{current.date}</span>
                <span>·</span>
                <span className="truncate">{current.category}</span>
              </div>
              <h3 className="mt-0.5 font-[family-name:var(--font-lexend)] text-sm sm:text-base font-bold text-white line-clamp-1 group-hover:text-teal-300 transition-colors">
                {current.title}
              </h3>
              <p className="mt-0.5 text-xs text-slate-300 line-clamp-1">{current.subtitle}</p>
            </Link>

            <div
              className="flex flex-wrap items-center gap-1.5 shrink-0"
              role="tablist"
              aria-label="Program group photos"
            >
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === active}
                  aria-label={`Show ${item.title}`}
                  onClick={() => setActive(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300 cursor-pointer",
                    idx === active
                      ? "w-6 bg-[#2dd4bf]"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
