"use client";

import React from "react";
import Image from "next/image";
import { COMPANY_PARTNERS, CLUB_PARTNERS } from "@/data/partners";
import { useCms } from "@/components/CmsProvider";

export function PartnerMarquee() {
  const { settings } = useCms();
  const baseCompanies =
    settings.partners.companies.length > 0 ? settings.partners.companies : COMPANY_PARTNERS;
  const baseClubs =
    settings.partners.clubs.length > 0 ? settings.partners.clubs : CLUB_PARTNERS;

  const companies = [...baseCompanies, ...baseCompanies];
  const clubs = [...baseClubs, ...baseClubs];

  return (
    <div className="marquee-pause space-y-6 overflow-hidden">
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
                {partner.logo ? (
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    loading="eager"
                    sizes="128px"
                    className="object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-bold text-xs text-[#17595D]">
                    {partner.name}
                  </div>
                )}
              </div>
              <span className="mt-1.5 text-[10px] font-medium text-slate-600 line-clamp-1">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>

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
                {club.logo ? (
                  <Image
                    src={club.logo}
                    alt={club.name}
                    fill
                    loading="eager"
                    sizes="112px"
                    className="object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-bold text-xs text-[#17595D]">
                    {club.name}
                  </div>
                )}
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
