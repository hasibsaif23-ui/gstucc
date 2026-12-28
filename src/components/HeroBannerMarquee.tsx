"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { HeroGroupPhoto } from "@/components/HeroPhotoShowcase";
import { BrandDotGrid4x4, BrandSkewedBadge } from "@/components/BrandMotifs";
import { EventDetailModal, EventPopupItem } from "@/components/EventDetailModal";
import type { CmsSiteSettings } from "@/lib/cmsTypes";
import { cn } from "@/lib/utils";

interface HeroBannerMarqueeProps {
  items: HeroGroupPhoto[];
  heroCopy?: CmsSiteSettings["hero"];
}

export function HeroBannerMarquee({ items, heroCopy }: HeroBannerMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const bumpRef = useRef(0);
  const hoveredRef = useRef(false);
  const dragRef = useRef<{ active: boolean; startX: number; lastX: number; moved: boolean }>({
    active: false,
    startX: 0,
    lastX: 0,
    moved: false,
  });

  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState<EventPopupItem | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.12, (now - lastTime) / 1000);
      lastTime = now;

      const track = trackRef.current;
      if (track && items.length > 0) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          if (!paused && !selectedEvent && !dragRef.current.active && !mq.matches) {
            const speed = hoveredRef.current ? 48 : 165;
            offsetRef.current += speed * dt;
          }

          if (Math.abs(bumpRef.current) > 0.25) {
            const delta = bumpRef.current * Math.min(1, dt * 10);
            offsetRef.current += delta;
            bumpRef.current -= delta;
          } else if (bumpRef.current !== 0) {
            offsetRef.current += bumpRef.current;
            bumpRef.current = 0;
          }

          offsetRef.current = ((offsetRef.current % halfWidth) + halfWidth) % halfWidth;
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;

          const cardPitch = halfWidth / items.length;
          const computedIndex =
            Math.floor((offsetRef.current + cardPitch * 0.35) / cardPitch) % items.length;
          setActiveIndex((prev) => (prev === computedIndex ? prev : computedIndex));
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [items.length, paused, selectedEvent]);

  const jumpSlides = (deltaSlides: number) => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;
    const halfWidth = track.scrollWidth / 2;
    const cardPitch = halfWidth / items.length;
    bumpRef.current += deltaSlides * cardPitch;
  };

  const jumpToIndex = (targetIdx: number) => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;
    const halfWidth = track.scrollWidth / 2;
    const cardPitch = halfWidth / items.length;
    const targetOffset = targetIdx * cardPitch;
    let diff = targetOffset - offsetRef.current;
    if (diff < -halfWidth / 2) diff += halfWidth;
    if (diff > halfWidth / 2) diff -= halfWidth;
    bumpRef.current = diff;
  };

  const loopedItems = [...items, ...items];
  const dotStep = Math.max(1, Math.floor(items.length / 5));
  const dotIndices = items
    .map((_, idx) => idx)
    .filter((idx) => idx % dotStep === 0)
    .slice(0, 6);
  const activeDotIdx = dotIndices.reduce(
    (best, curr) => (curr <= activeIndex ? curr : best),
    dotIndices[0] ?? 0
  );
  const currentHighlight = items[activeIndex] ?? items[0];

  const copy = heroCopy ?? {
    eyebrowBadge: "Est. 2017",
    eyebrowLabel: "GSTU Career Club",
    headlineLine1: "Join &",
    headlineAccent: "Grow",
    headlineEnd: "with Us.",
    subtitleLine1: "More skills. Better connections. Greater opportunities.",
    subtitleLine2:
      "Shaping student careers through 500+ workshops, fairs, and leadership programs.",
    primaryCtaLabel: "Explore Our Journey",
    primaryCtaHref: "#previous-events",
    secondaryCtaLabel: "500+ Programs",
    secondaryCtaHref: "/events",
  };

  return (
    <section
      aria-label="GSTU Career Club Hero Banner and Program Showcase"
      className="relative isolate flex flex-col lg:block overflow-hidden bg-[#063F38] text-white"
    >
      {/* Background Dark Forest Teal to Deep Navy Canvas */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#063F38] via-[#0c4a48] to-[#232935]" />
      <BrandDotGrid4x4 className="top-6 left-6 h-12 w-12 opacity-40 hidden sm:block z-10" variant="dark" />

      {/* Full-Height Horizontal Continuous Marquee — Clean Event Name + Date only; click to open details */}
      <div
        className="relative order-2 lg:order-none lg:absolute lg:inset-0 h-[270px] sm:h-[380px] lg:h-full overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
        onMouseMove={(e) => {
          hoveredRef.current = e.clientX > window.innerWidth * 0.36;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
          dragRef.current.active = false;
        }}
        onPointerDown={(e) => {
          dragRef.current = { active: true, startX: e.clientX, lastX: e.clientX, moved: false };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.lastX;
          if (Math.abs(e.clientX - dragRef.current.startX) > 8) {
            dragRef.current.moved = true;
          }
          dragRef.current.lastX = e.clientX;
          offsetRef.current -= dx * 1.15;
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerCancel={() => {
          dragRef.current.active = false;
        }}
      >
        <div className="h-full w-full lg:[mask-image:linear-gradient(90deg,transparent_0%,transparent_22%,rgba(0,0,0,0.06)_30%,rgba(0,0,0,0.28)_39%,rgba(0,0,0,0.72)_51%,rgba(0,0,0,1)_64%)] lg:[-webkit-mask-image:linear-gradient(90deg,transparent_0%,transparent_22%,rgba(0,0,0,0.06)_30%,rgba(0,0,0,0.28)_39%,rgba(0,0,0,0.72)_51%,rgba(0,0,0,1)_64%)]">
          <div
            ref={trackRef}
            className="flex h-full items-stretch will-change-transform motion-reduce:overflow-x-auto"
          >
            {loopedItems.map((photo, idx) => (
              <button
                key={`${photo.id}-${idx}`}
                type="button"
                onClick={() => {
                  if (dragRef.current.moved) return;
                  setSelectedEvent({
                    title: photo.title,
                    date: photo.date,
                    image: photo.image,
                    description: photo.subtitle,
                  });
                }}
                aria-label={`View details for ${photo.title}`}
                className="group relative -ml-6 first:ml-0 h-full w-[260px] sm:w-[340px] md:w-[410px] lg:w-[450px] xl:w-[500px] shrink-0 overflow-hidden bg-[#063F38] text-left cursor-pointer [mask-image:linear-gradient(90deg,transparent_0%,black_8%,black_92%,transparent_100%)] [-webkit-mask-image:linear-gradient(90deg,transparent_0%,black_8%,black_92%,transparent_100%)] focus:outline-none"
              >
                <Image
                  src={photo.image}
                  alt={`${photo.title} (${photo.date})`}
                  fill
                  priority={idx < 4}
                  loading={idx >= 4 ? "eager" : undefined}
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 410px, 500px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  draggable={false}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#063F38]/90 via-transparent to-[#063F38]/25" />

                {/* Clean Caption Pill: Only Date + Event Name (No AI category tags) */}
                <div className="absolute right-8 bottom-6 sm:bottom-10 lg:bottom-20 left-8 rounded-xl bg-[#0e1b23]/84 border border-white/14 px-4 py-2.5 backdrop-blur-md transition-colors group-hover:border-[#1ECAD3]/45">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#5EEAD4]">
                    {photo.date}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-lexend)] text-xs sm:text-sm font-semibold tracking-tight text-white line-clamp-1">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#063F38]/90 via-[#063F38]/35 to-transparent z-10"
        />
      </div>

      {/* Left Foreground Hero Content */}
      <div className="relative order-1 lg:order-none z-20 flex min-h-[300px] sm:min-h-[390px] lg:min-h-[calc(100svh-81px)] w-full items-center pl-4 pr-4 pt-8 pb-6 sm:pl-6 sm:pr-6 lg:pl-10 lg:pr-12 lg:py-20 pointer-events-none">
        <div className="relative z-20 max-w-xl pointer-events-auto">
          <div className="inline-flex items-center gap-2.5">
            <BrandSkewedBadge variant="teal" className="px-2.5 py-0.5 border border-[#1ECAD3]/35">
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E7F1EF]">
                {copy.eyebrowBadge}
              </span>
            </BrandSkewedBadge>
            <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#5EEAD4]">
              {copy.eyebrowLabel}
            </p>
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-lexend)] text-[2.5rem] sm:text-[3.4rem] lg:text-[4rem] xl:text-[4.55rem] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
            {copy.headlineLine1}
            <br />
            <span className="bg-gradient-to-r from-[#2DD4BF] to-[#1ECAD3] bg-clip-text text-transparent">
              {copy.headlineAccent}
            </span>{" "}
            {copy.headlineEnd}
          </h1>

          <p className="mt-5 max-w-[30rem] font-[family-name:var(--font-source-sans)] text-[16px] sm:text-[18px] leading-[1.65] font-normal text-[#E7F1EF]/90 tracking-[0.005em]">
            {copy.subtitleLine1}
            <br />
            {copy.subtitleLine2}
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={copy.primaryCtaHref}
              className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full border-2 border-[#1ECAD3]/85 bg-[#17595D]/85 px-7 py-3 font-[family-name:var(--font-lexend)] text-sm sm:text-[15px] font-semibold tracking-tight text-white shadow-[0_8px_28px_rgba(30,202,211,0.22)] backdrop-blur-sm transition-all duration-200 hover:bg-[#17595D] hover:border-[#1ECAD3] cursor-pointer"
            >
              <span>{copy.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href={copy.secondaryCtaHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-[#232935]/75 px-6 py-3 font-[family-name:var(--font-lexend)] text-sm font-medium tracking-tight text-slate-100 backdrop-blur-sm transition-colors hover:border-[#1ECAD3]/65 hover:bg-[#232935] cursor-pointer"
            >
              <span>{copy.secondaryCtaLabel}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Dock (Left-aligned clear of floating AI button on 390px mobile; centered on sm+) */}
      <div className="relative order-3 lg:order-none lg:absolute lg:bottom-5 lg:left-0 lg:right-0 z-30 flex items-center justify-start pl-3 pr-20 sm:justify-center sm:px-0 gap-3 pb-4 pt-2 lg:pb-0 lg:pt-0">
        <div className="inline-flex items-center gap-0.5 sm:gap-1 rounded-full border border-white/15 bg-[#0e1b23]/88 px-2 sm:px-2.5 py-1 backdrop-blur-md shadow-xl">
          <button
            type="button"
            onClick={() => jumpSlides(-1)}
            aria-label="Scroll previous club event photos"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-200 hover:bg-white/10 hover:text-[#1ECAD3] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume automatic photo marquee" : "Pause automatic photo marquee"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-teal-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>

          <div className="flex items-center gap-0 sm:gap-0.5 px-0.5 sm:px-1" role="tablist" aria-label="Hero showcase highlights">
            {dotIndices.map((idx) => {
              const isActive = idx === activeDotIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Jump to showcase photo ${idx + 1}`}
                  onClick={() => jumpToIndex(idx)}
                  className="inline-flex h-8 min-w-[16px] sm:min-w-[20px] items-center justify-center px-0.5 sm:px-1 cursor-pointer"
                >
                  <span
                    className={cn(
                      "block h-2 rounded-full transition-all duration-300",
                      isActive
                        ? "w-5 sm:w-6 bg-[#1ECAD3] shadow-[0_0_8px_rgba(30,202,211,0.75)]"
                        : "w-2 bg-white/40 hover:bg-white/75"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => jumpSlides(1)}
            aria-label="Scroll next club event photos"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-200 hover:bg-white/10 hover:text-[#1ECAD3] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {currentHighlight && (
            <span className="hidden md:inline-block max-w-[260px] truncate border-l border-white/15 pl-2.5 pr-1 font-mono text-[10px] tracking-wide text-slate-200">
              {currentHighlight.date} · {currentHighlight.title}
            </span>
          )}
        </div>
      </div>

      <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </section>
  );
}
