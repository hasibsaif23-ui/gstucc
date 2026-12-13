import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  BrandDiagonalRibbon,
  BrandDotGrid4x4,
  BrandOrbitalArc,
  BrandWaveCorner,
} from "@/components/BrandMotifs";
import { ScrollReveal } from "@/components/MotionPrimitives";

export function PageHeader({
  eyebrow,
  title,
  accent,
  description,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  breadcrumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#063F38] via-[#104547] to-[#232935] pt-14 pb-14 sm:pt-18 sm:pb-18 text-white">
      <div className="bg-brand-dots-dark pointer-events-none absolute inset-0 opacity-60" />
      <BrandWaveCorner position="top-right" variant="dark" />
      <BrandOrbitalArc className="bottom-4 right-10 h-32 w-32 opacity-60 hidden sm:block" variant="dark" />
      <BrandDotGrid4x4 className="top-8 left-6 h-12 w-12 opacity-45 hidden lg:block" variant="dark" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal y={14}>
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs font-mono text-slate-300">
            <Link href="/" className="hover:text-[#1ECAD3] transition-colors cursor-pointer">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#1ECAD3]">{breadcrumb}</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#5EEAD4]">{eyebrow}</p>
          <h1 className="mt-2.5 max-w-4xl font-[family-name:var(--font-lexend)] text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {title}{" "}
            {accent && (
              <span className="font-[family-name:var(--font-eb-garamond)] italic font-normal text-[#1ECAD3]">
                {accent}
              </span>
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200/90">
            {description}
          </p>
        </ScrollReveal>
      </div>
      <div className="mt-10">
        <BrandDiagonalRibbon />
      </div>
    </section>
  );
}
