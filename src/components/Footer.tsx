"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ShieldCheck } from "lucide-react";
import {
  FacebookBrandIcon,
  LinkedInBrandIcon,
  YouTubeBrandIcon,
} from "@/components/SocialBrandIcons";
import {
  BrandDiagonalRibbon,
  BrandDotGrid4x4,
  BrandFlowingWaveFooter,
  BrandWaveCorner,
} from "@/components/BrandMotifs";
import { useCms } from "@/components/CmsProvider";

export function Footer() {
  const { settings } = useCms();

  return (
    <footer className="relative overflow-hidden bg-[#232935] text-slate-200">
      <BrandFlowingWaveFooter topBg="#0d3d3c" />
      <BrandWaveCorner position="top-right" variant="dark" />
      <BrandDotGrid4x4 className="hidden lg:block bottom-14 left-4 h-10 w-10 opacity-35" variant="dark" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Identity Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block rounded-xl bg-white px-3.5 py-2.5 shadow-sm ring-1 ring-white/20"
            >
              <div className="relative h-10 w-[164px]">
                <Image
                  src="/images/brand/gstucc_logo_horizontal.webp"
                  alt="GSTU Career Club — Join and Grow With Us"
                  fill
                  sizes="170px"
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300/90">
              {settings.footer.description}
            </p>
            <p className="font-mono text-[11px] tracking-wider text-[#5EEAD4]">
              {settings.footer.mottoLine}
            </p>
          </div>

          {/* Club Navigation Column */}
          <div>
            <h3 className="font-[family-name:var(--font-lexend)] text-xs font-semibold uppercase tracking-[0.2em] text-[#1ECAD3] mb-4">
              GSTU Career Club
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/about", label: "About Club & GSTU" },
                { href: "/committee", label: "Committee & Find Membership" },
                { href: "/events", label: "Events & Photo Archive" },
                { href: "/blog", label: "Club Blog & Insights" },
                { href: "/initiatives", label: "2026–27 Strategic Roadmap" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-[32px] items-center text-slate-300 hover:text-[#1ECAD3] transition-colors cursor-pointer"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Charter & Partnerships Column */}
          <div>
            <h3 className="font-[family-name:var(--font-lexend)] text-xs font-semibold uppercase tracking-[0.2em] text-[#1ECAD3] mb-4">
              Governance &amp; Network
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/constitution" className="inline-flex min-h-[32px] items-center text-slate-300 hover:text-[#1ECAD3] transition-colors cursor-pointer">
                  Club Constitution (Art. 1–13)
                </Link>
              </li>
              <li>
                <Link href="/partnerships" className="inline-flex min-h-[32px] items-center text-slate-300 hover:text-[#1ECAD3] transition-colors cursor-pointer">
                  Company &amp; Club Collaborations
                </Link>
              </li>
              <li>
                <Link href="/join" className="inline-flex min-h-[32px] items-center text-slate-300 hover:text-[#1ECAD3] transition-colors cursor-pointer">
                  Join the Club
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex min-h-[32px] items-center text-slate-300 hover:text-[#1ECAD3] transition-colors cursor-pointer">
                  Contact &amp; Collaborate
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Column */}
          <div className="space-y-3.5 text-sm">
            <h3 className="font-[family-name:var(--font-lexend)] text-xs font-semibold uppercase tracking-[0.2em] text-[#1ECAD3] mb-4">
              Get in Touch
            </h3>
            <div className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="h-4 w-4 text-[#1ECAD3] mt-0.5 shrink-0" />
              <span className="leading-relaxed">{settings.contact.location}</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Mail className="h-4 w-4 text-[#1ECAD3] shrink-0" />
              <a
                href={`mailto:${settings.contact.primaryEmail}`}
                className="hover:text-[#1ECAD3] transition-colors cursor-pointer break-all"
              >
                {settings.contact.primaryEmail}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Phone className="h-4 w-4 text-[#1ECAD3] shrink-0" />
              <a
                href={`tel:+88${settings.contact.officialPhone.replace(/[^\d]/g, "")}`}
                className="hover:text-[#1ECAD3] transition-colors cursor-pointer"
              >
                {settings.contact.officialPhone}
              </a>
            </div>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={settings.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GSTU Career Club Facebook"
                title="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1ECAD3] text-[#18212C] shadow-md transition-all duration-200 hover:-translate-y-1 hover:scale-110 hover:bg-white hover:text-[#063F38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECAD3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#232935] cursor-pointer"
              >
                <FacebookBrandIcon className="h-5 w-5" />
              </a>
              <a
                href={settings.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GSTU Career Club LinkedIn"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1ECAD3] text-[#18212C] shadow-md transition-all duration-200 hover:-translate-y-1 hover:scale-110 hover:bg-white hover:text-[#063F38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECAD3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#232935] cursor-pointer"
              >
                <LinkedInBrandIcon className="h-5 w-5" />
              </a>
              <a
                href={settings.contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GSTU Career Club YouTube"
                title="YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1ECAD3] text-[#18212C] shadow-md transition-all duration-200 hover:-translate-y-1 hover:scale-110 hover:bg-white hover:text-[#063F38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECAD3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#232935] cursor-pointer"
              >
                <YouTubeBrandIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 pb-2 sm:pr-20 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{new Date().getUTCFullYear()}</span> {settings.about.clubName} ({settings.about.shortName}).{" "}
            {settings.about.tagline}.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-slate-400">
              {settings.footer.bottomTagline}
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300 hover:text-[#1ECAD3] transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>

      <BrandDiagonalRibbon />
    </footer>
  );
}
