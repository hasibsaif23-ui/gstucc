"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface TimelineEntry {
  id: string;
  date: string;
  badge: string;
  title: string;
  subtitle?: string;
  description: string;
}

export function ScrollTimeline({
  entries,
  dark = false,
}: {
  entries: TimelineEntry[];
  dark?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.6;
      const scrolledPast = triggerPoint - rect.top;
      const progress = Math.max(0, Math.min(1, scrolledPast / Math.max(1, rect.height)));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-5xl py-6">
      {/* Track line */}
      <div
        className={cn(
          "absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2",
          dark ? "bg-slate-800" : "bg-slate-200"
        )}
      />

      {/* Active Scroll Progress Line */}
      <div
        className="absolute left-4 md:left-1/2 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#17595D] to-[#1ECAD3] transition-all duration-100 ease-out"
        style={{ height: `${scrollProgress * 100}%` }}
      />

      <div className="relative z-10 flex flex-col gap-12 md:gap-16">
        {entries.map((entry, index) => {
          const itemThreshold = index / Math.max(1, entries.length - 1);
          const isActive = scrollProgress >= itemThreshold - 0.08;
          const isEven = index % 2 === 0;

          return (
            <div
              key={entry.id}
              className={cn(
                "relative flex flex-col md:flex-row items-start w-full",
                isEven ? "md:flex-row-reverse" : ""
              )}
            >
              {/* Node dot */}
              <div
                className={cn(
                  "absolute left-4 md:left-1/2 top-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 transition-all duration-300 z-20",
                  isActive
                    ? "border-[#1ECAD3] bg-[#17595D] scale-125 shadow-[0_0_0_4px_rgba(23,89,93,0.2)]"
                    : dark
                      ? "border-slate-700 bg-slate-800"
                      : "border-[#CDE0DD] bg-[#E7F1EF]"
                )}
              />

              <div className="hidden md:block w-1/2" />

              <div
                className={cn(
                  "w-full md:w-1/2 pl-12 md:pl-0 transition-all duration-500",
                  isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left",
                  isActive ? "opacity-100 translate-y-0" : "opacity-65 translate-y-3"
                )}
              >
                <div
                  className={cn(
                    "inline-flex flex-wrap items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-mono tracking-wider",
                    dark
                      ? "border-[#17595D]/70 bg-[#063F38]/60 text-[#5EEAD4]"
                      : "border-[#CDE0DD] bg-[#E7F1EF] text-[#17595D]"
                  )}
                >
                  <span>{entry.date}</span>
                  <span>·</span>
                  <span>{entry.badge}</span>
                </div>

                <h3
                  className={cn(
                    "mt-3 font-[family-name:var(--font-lexend)] text-xl font-bold tracking-tight",
                    dark ? "text-white" : "text-[#232935]"
                  )}
                >
                  {entry.title}
                </h3>

                {entry.subtitle && (
                  <p
                    className={cn(
                      "mt-1 text-xs font-mono uppercase tracking-wider",
                      dark ? "text-[#5EEAD4]/90" : "text-[#17595D]"
                    )}
                  >
                    {entry.subtitle}
                  </p>
                )}

                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed",
                    dark ? "text-slate-300" : "text-[#4A5A6A]"
                  )}
                >
                  {entry.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
