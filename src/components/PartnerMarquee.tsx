"use client";

import React from "react";
import Image from "next/image";
import { COMPANY_PARTNERS, CLUB_PARTNERS } from "@/data/partners";

export function PartnerMarquee() {
  const companies = [...COMPANY_PARTNERS, ...COMPANY_PARTNERS];
  const clubs = [...CLUB_PARTNERS, ...CLUB_PARTNERS];

  return (
    <div className="marquee-pause space-y-6 overflow-hidden">
      {/* Row 1: Corporate & Training Partners */}
      <div>
        <p className="mb-3 px-4 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-[#0f5c61]">
          Corporate, Industry &amp; Training Collaborations
        </p>
        <div className="animate-marquee-left gap-4">
          {companies.map((partner, idx) => (
            <div
              key={`co-${partner.id}-${idx}`}
              className="group flex h-24 w-48 shrink-0 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 shadow-xs transition-all duration-200 hover:border-[#0f5c61]/50 hover:shadow-md"
              title={`${partner.name} — ${partner.verifiedContext}`}
            >
              <div className="relative h-12 w-32">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  loading="eager"
                  sizes="128px"
                  className="object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <span className="mt-1.5 text-[10px] font-medium text-slate-600 line-clamp-1">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Inter-University & Campus Clubs */}
      <div>
        <p className="mb-3 px-4 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-slate-600">
          University Career Alliances &amp; Campus Collaborators
        </p>
        <div className="animate-marquee-right gap-4">
          {clubs.map((club, idx) => (
            <div
              key={`cl-${club.id}-${idx}`}
              className="group flex h-24 w-48 shrink-0 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 shadow-xs transition-all duration-200 hover:border-[#0f5c61]/50 hover:shadow-md"
              title={`${club.name} — ${club.verifiedContext}`}
            >
              <div className="relative h-12 w-28">
                <Image
                  src={club.logo}
                  alt={club.name}
                  fill
                  loading="eager"
                  sizes="112px"
                  className="object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <span className="mt-1.5 text-[10px] font-medium text-slate-600 line-clamp-1">
                {club.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
