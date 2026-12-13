import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { CLUB_IDENTITY } from "@/data/organization";
import { BrandDiagonalRibbon, BrandWaveCorner } from "@/components/BrandMotifs";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#232935] text-slate-200">
      {/* Top Official Letterhead Ribbon (Forest Teal -> Diagonal Silver Stripes -> Deep Navy) */}
      <BrandDiagonalRibbon flip={true} />
      <BrandWaveCorner position="top-right" variant="dark" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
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
              Non-profit, non-political student-led career development organization empowering students with professional skills, mentorship, leadership, and corporate opportunities since{" "}
              <span className="text-white font-medium">{CLUB_IDENTITY.foundedDate}</span>.
            </p>
          </div>

          {/* Club Navigation Column */}
          <div>
            <h3 className="font-[family-name:var(--font-lexend)] text-xs font-semibold uppercase tracking-[0.2em] text-[#1ECAD3] mb-4">
              GSTU Career Club
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/about", label: "About Club & Origins" },
                { href: "/committee", label: "Executive Committee 2025–26" },
                { href: "/events", label: "Events & Photo Gallery" },
                { href: "/initiatives", label: "Strategic Roadmap 2026–27" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-slate-300 hover:text-[#1ECAD3] transition-colors cursor-pointer"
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
              Charter &amp; Network
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/constitution" className="text-slate-300 hover:text-[#1ECAD3] transition-colors cursor-pointer">
                  Club Constitution (Art. 1–13)
                </Link>
              </li>
              <li>
                <Link href="/partnerships" className="text-slate-300 hover:text-[#1ECAD3] transition-colors cursor-pointer">
                  Company &amp; Club Collaborations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-[#1ECAD3] transition-colors cursor-pointer">
                  Contact &amp; Inquiries Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Column */}
          <div className="space-y-3 text-sm">
            <h3 className="font-[family-name:var(--font-lexend)] text-xs font-semibold uppercase tracking-[0.2em] text-[#1ECAD3] mb-4">
              Official Desk
            </h3>
            <div className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="h-4 w-4 text-[#1ECAD3] mt-0.5 shrink-0" />
              <span>{CLUB_IDENTITY.contacts.location}</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Mail className="h-4 w-4 text-[#1ECAD3] shrink-0" />
              <a
                href={`mailto:${CLUB_IDENTITY.contacts.primaryEmail}`}
                className="hover:text-[#1ECAD3] transition-colors cursor-pointer break-all"
              >
                {CLUB_IDENTITY.contacts.primaryEmail}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Phone className="h-4 w-4 text-[#1ECAD3] shrink-0" />
              <span>{CLUB_IDENTITY.contacts.officialPhone} / {CLUB_IDENTITY.contacts.pagePhone}</span>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={CLUB_IDENTITY.contacts.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#17595D]/70 bg-[#063F38]/70 px-3 py-1.5 text-xs font-medium text-slate-100 hover:border-[#1ECAD3] hover:text-[#1ECAD3] transition-colors cursor-pointer"
              >
                <span>Facebook ({CLUB_IDENTITY.contacts.facebookFollowers})</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={CLUB_IDENTITY.contacts.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#17595D]/70 bg-[#063F38]/70 px-3 py-1.5 text-xs font-medium text-slate-100 hover:border-[#1ECAD3] hover:text-[#1ECAD3] transition-colors cursor-pointer"
              >
                <span>YouTube</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {CLUB_IDENTITY.name} ({CLUB_IDENTITY.shortName}).{" "}
            {CLUB_IDENTITY.tagline}.
          </p>
          <p className="font-mono text-slate-400">
            Student-Led Career Development Organization · Est. 2017
          </p>
        </div>
      </div>

      {/* Bottom Letterhead Signature Bar matching Pages 1–2 Footer Geometry */}
      <BrandDiagonalRibbon />
    </footer>
  );
}
