import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Award, Landmark, Mail, Phone, Users } from "lucide-react";
import {
  FacebookBrandIcon,
  LinkedInBrandIcon,
  YouTubeBrandIcon,
} from "@/components/SocialBrandIcons";
import { HeroBannerMarquee } from "@/components/HeroBannerMarquee";
import { HERO_GROUP_PHOTOS } from "@/data/events";
import { AnimatedCounters } from "@/components/AnimatedCounters";
import { HowWeBuildLeadersWings } from "@/components/HowWeBuildLeadersWings";
import { BentoEventGallery } from "@/components/BentoEventGallery";
import { NoticeBoardSection } from "@/components/NoticeBoardSection";
import { PartnerMarquee } from "@/components/PartnerMarquee";
import {
  BrandBrushHighlight,
  BrandCrestWatermark,
  BrandDiagonalRibbon,
  BrandDiamondDivider,
  BrandDotGrid4x4,
  BrandOrbitalArc,
  BrandWaveCorner,
} from "@/components/BrandMotifs";
import {
  ParallaxBrandLayer,
  ScrollReveal,
  SpotlightCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { FeaturedEventsInteractive } from "@/components/HomepageInteractiveSections";
import { ABOUT_GSTU_INFO, CLUB_IDENTITY, CLUB_PRINCIPLES } from "@/data/organization";
import { ADVISORY_COUNCIL, EXECUTIVE_COMMITTEE_2025_26 } from "@/data/committee";
import { ROADMAP_TIMELINE } from "@/data/roadmap";

export default function HomePage() {
  const topBoard = EXECUTIVE_COMMITTEE_2025_26.filter((m) => m.tier === "executive-board");

  return (
    <div id="home" className="flex flex-col overflow-x-clip">
      {/* 1. HOME — HERO BANNER + MEASURED IMPACT STATISTICS */}
      <HeroBannerMarquee items={HERO_GROUP_PHOTOS} />
      <AnimatedCounters />

      {/* 2. ABOUT SECTION (PART 1: ABOUT GSTU CAREER CLUB | PART 2: ABOUT GSTU) */}
      <section id="about" className="scroll-mt-28 relative overflow-hidden bg-[#E7F1EF] py-14 lg:py-18">
        <BrandWaveCorner position="top-right" variant="light" />
        <ParallaxBrandLayer offset={16} className="pointer-events-none absolute -left-16 bottom-12">
          <BrandCrestWatermark className="relative h-80 w-80 opacity-[0.045]" />
        </ParallaxBrandLayer>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Part 1: About GSTU Career Club */}
          <ScrollReveal className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6 relative">
              <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-[#CDE0DD] bg-white p-2.5 shadow-lg">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/events/club_banner_group.webp"
                    alt="GSTU Career Club members, executive committee, and advisors"
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-6 flex items-center gap-3 rounded-2xl border border-[#CDE0DD] bg-white px-4 py-3 shadow-xl">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white">
                  <Image
                    src="/images/brand/gstucc_logo_square.webp"
                    alt="GSTU Career Club Official Crest"
                    fill
                    sizes="44px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-lexend)] text-xs font-bold text-[#232935]">
                    &ldquo;{CLUB_IDENTITY.tagline}&rdquo;
                  </p>
                  <p className="font-mono text-[11px] text-[#17595D]">
                    Founded {CLUB_IDENTITY.foundedDate}
                  </p>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
                About · Part 01
              </p>
              <h2 className="font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight text-[#232935]">
                About GSTU Career Club
              </h2>
              <p className="text-base leading-relaxed text-[#4A5A6A]">
                {CLUB_IDENTITY.aboutText}
              </p>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#17595D] mb-2.5">
                  Eight Core Values (Constitution Art. 1.03)
                </p>
                <div className="flex flex-wrap gap-2">
                  {CLUB_PRINCIPLES.map((principle) => (
                    <span
                      key={principle}
                      className="rounded-lg border border-[#CDE0DD] bg-white px-3 py-1.5 text-xs font-semibold text-[#232935] shadow-2xs transition-colors hover:border-[#17595D] hover:text-[#17595D]"
                    >
                      {principle}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#17595D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#063F38] transition-colors cursor-pointer"
                >
                  <span>Read Our Story &amp; About GSTU</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <BrandDiamondDivider className="py-1" variant="light" />

          {/* Part 2: Dedicated About GSTU Card */}
          <ScrollReveal delay={0.05}>
            <div className="relative overflow-hidden rounded-3xl border border-[#CDE0DD] bg-white p-6 sm:p-8 shadow-sm">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935]" />
              <BrandDotGrid4x4 className="bottom-4 right-5 h-11 w-11 opacity-40 hidden lg:block" variant="light" />
              <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="min-w-0 lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#17595D]">
                    <Landmark className="h-4 w-4 shrink-0" />
                    <span>About · Part 02 — About GSTU</span>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#CDE0DD] bg-white p-1">
                      <Image
                        src={ABOUT_GSTU_INFO.sealImage}
                        alt="Gopalganj Science and Technology University Emblem"
                        fill
                        sizes="48px"
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-lexend)] text-xl sm:text-2xl font-bold text-[#232935]">
                        {ABOUT_GSTU_INFO.title}
                      </h3>
                      <p className="font-mono text-xs text-[#4A5A6A]">
                        Est. {ABOUT_GSTU_INFO.established} · {ABOUT_GSTU_INFO.campusArea} · Motto: &ldquo;{ABOUT_GSTU_INFO.motto}&rdquo;
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#4A5A6A]">
                    {ABOUT_GSTU_INFO.paragraphs[0]} {ABOUT_GSTU_INFO.paragraphs[1]}
                  </p>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#CDE0DD]">
                    <Image
                      src={ABOUT_GSTU_INFO.campusImage}
                      alt="Gopalganj Science and Technology University Campus"
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. EVENTS — ANIMATED HIGHLIGHTS MARQUEE + PREVIOUS EVENTS & FLAGSHIP PROGRAMS */}
      <section
        id="events"
        className="scroll-mt-28 relative overflow-hidden bg-[#E7F1EF]/55 pt-16 pb-14 lg:pt-20 lg:pb-16 border-t border-[#CDE0DD]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
                Club Moments · On Campus &amp; Stage
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight text-[#232935]">
                Moments Across Seminars &amp; Stage
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#4A5A6A]">
              Click any photo to view it full-size with stories and dates from our fairs, competitions, and training workshops.
            </p>
          </ScrollReveal>
        </div>
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <BentoEventGallery showMarquee={true} showGrid={false} />
        </div>
      </section>

      <FeaturedEventsInteractive />

      {/* 4. UPCOMING EVENTS — STRATEGIC ROADMAP PREVIEW */}
      <section
        id="upcoming-events"
        className="scroll-mt-28 relative overflow-hidden bg-[#f8fbfa] py-20 lg:py-24 border-t border-[#CDE0DD]"
      >
        <BrandOrbitalArc className="top-6 right-8 h-36 w-36 opacity-70 hidden md:block" variant="light" />
        <BrandDotGrid4x4 className="bottom-10 left-8 h-12 w-12 opacity-45 hidden lg:block" variant="light" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
              Upcoming Calendar · Dec 2026 – Dec 2027
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight text-[#232935]">
              Upcoming Club Initiatives
            </h2>
          </ScrollReveal>

          <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP_TIMELINE.slice(0, 4).map((item) => (
              <StaggerItem key={item.id}>
                <SpotlightCard className="h-full rounded-2xl border border-[#CDE0DD] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#17595D] hover:shadow-md">
                  <div className="relative z-10">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#17595D]">
                      {item.date}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5A6A]">{item.description}</p>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Enlarged centered Roadmap CTA below the 4 cards */}
          <div className="mt-10 flex justify-center">
            <Link
              href="/initiatives"
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-8 py-3.5 font-[family-name:var(--font-lexend)] text-sm sm:text-base font-bold text-white shadow-lg shadow-[#17595D]/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
            >
              <span>Explore the 13-Month Roadmap</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. NOTICES — OFFICIAL NOTICE BOARD & ANNOUNCEMENTS */}
      <NoticeBoardSection />

      {/* 6. TEAM — EXECUTIVE COMMITTEE 2025-26 LEADERSHIP PREVIEW */}
      <section
        id="team"
        className="scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-[#232935] via-[#13383b] to-[#063F38] text-white"
      >
        <BrandDiagonalRibbon flip={true} />
        <BrandWaveCorner position="top-right" variant="dark" />
        <BrandDotGrid4x4 className="bottom-10 right-8 h-12 w-12 opacity-45 hidden lg:block" variant="dark" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:py-24 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#1ECAD3]">
                Club Leadership · 2025–26 Charter Roster
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight">
                Executive Board &amp; Advisory Panel
              </h2>
            </div>
            <Link
              href="/committee"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#1ECAD3]/40 bg-[#063F38]/70 px-5 py-2.5 text-sm font-semibold text-[#E7F1EF] hover:bg-[#17595D] hover:text-white transition-colors cursor-pointer self-start"
            >
              <span>View Full Committee List ({EXECUTIVE_COMMITTEE_2025_26.length}) &amp; Past Leaders</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </ScrollReveal>

          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topBoard.map((member) => {
              const initials = member.name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("");
              return (
                <StaggerItem key={`${member.position}-${member.name}`}>
                  <Link
                    href="/committee"
                    className="group block overflow-hidden rounded-2xl border border-[#17595D]/70 bg-[#1b2430]/95 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-[#1ECAD3]/80 hover:shadow-2xl cursor-pointer"
                  >
                    {member.photo ? (
                      <div className="relative aspect-[940/788] w-full overflow-hidden bg-white">
                        <Image
                          src={member.photo}
                          alt={`${member.name} — ${member.position}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[940/788] w-full items-center justify-center bg-gradient-to-br from-[#063F38] to-[#17595D] font-[family-name:var(--font-lexend)] text-3xl font-bold text-white">
                        {initials}
                      </div>
                    )}
                    <div className="flex items-center justify-between border-t border-white/10 bg-[#16202b] px-4 py-2.5 text-[11px] font-mono">
                      <span className="text-[#1ECAD3] uppercase tracking-wider font-semibold">
                        {member.position}
                      </span>
                      {member.department && member.batch && (
                        <span className="text-slate-300">
                          {member.department} · {member.batch}
                        </span>
                      )}
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <ScrollReveal delay={0.08} className="mt-10 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5 text-[#1ECAD3]">
                <Award className="h-5 w-5" />
                <span className="font-[family-name:var(--font-lexend)] text-sm font-semibold text-white">
                  Club Advisory Council ({ADVISORY_COUNCIL.length} Advisors)
                </span>
              </div>
              <span className="font-mono text-xs text-slate-300">
                Faculty Mentors Guiding Our Programs &amp; Growth
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {ADVISORY_COUNCIL.map((adv) => (
                <span
                  key={adv.name}
                  className="rounded-lg border border-white/15 bg-[#232935]/75 px-3 py-1.5 text-xs text-slate-200"
                >
                  {adv.name}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. WINGS — HOW GSTU CAREER CLUB BUILDS LEADERS THROUGH SIX WINGS */}
      <HowWeBuildLeadersWings />

      {/* 8. COLLABORATIONS — TRUSTED BY CORPORATE RECRUITERS & CAREER CLUBS */}
      <section
        id="collaborations"
        className="scroll-mt-28 relative bg-[#f7fbfa] py-20 border-t border-[#CDE0DD]"
      >
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
            50+ Club &amp; Industry Collaborations
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#232935]">
            Trusted by Corporate Recruiters &amp; Career Clubs
          </h2>
          <BrandDiamondDivider className="mt-4" variant="light" />
        </ScrollReveal>
        <PartnerMarquee />
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 px-4">
          <Link
            href="/partnerships"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#17595D]/40 bg-[#E7F1EF] px-6 py-3 text-sm font-semibold text-[#17595D] hover:bg-[#17595D] hover:text-white transition-colors cursor-pointer"
          >
            <span>See All Collaborations</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#17595D] px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#063F38] transition-colors cursor-pointer"
          >
            <span>Collaborate with GSTUCC</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      {/* 9. CONTACT — FINAL CLUB CTA BANNER */}
      <section
        id="contact"
        className="scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-[#063F38] via-[#17595D] to-[#0d3d3c] py-20 text-white"
      >
        <div className="bg-brand-dots-dark pointer-events-none absolute inset-0 opacity-40" />
        <BrandWaveCorner position="bottom-left" variant="dark" />
        <ParallaxBrandLayer offset={14} className="pointer-events-none absolute right-6 top-6">
          <BrandCrestWatermark className="relative h-64 w-64 opacity-[0.08]" />
        </ParallaxBrandLayer>
        <ScrollReveal className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <BrandBrushHighlight className="text-xs font-mono uppercase tracking-widest text-[#5EEAD4]">
            <span className="inline-flex items-center gap-2">
              <Users className="h-3.5 w-3.5 text-[#1ECAD3]" />
              <span>Join and Grow With Us</span>
            </span>
          </BrandBrushHighlight>
          <h2 className="mt-5 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Ready to Collaborate or Join GSTU Career Club?
          </h2>
          <BrandDiamondDivider className="mt-4" variant="dark" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#E7F1EF]/90">
            Whether you are a student eager to grow your skills, a company planning a campus session, or a fellow university club, our team would love to hear from you.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/join"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#232935] shadow-xl hover:bg-[#E7F1EF] transition-colors cursor-pointer"
            >
              <span>Join the Club</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#1ECAD3]/75 bg-[#063F38]/75 px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#17595D] transition-colors cursor-pointer"
            >
              <span>Collaborate with GSTUCC</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            {/* Quick Pop-Up Social & Direct Contact Icon Cluster */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:pl-1">
              {[
                {
                  label: "Facebook",
                  href: CLUB_IDENTITY.contacts.facebookUrl,
                  external: true,
                  icon: <FacebookBrandIcon className="h-5 w-5" />,
                },
                {
                  label: "LinkedIn",
                  href: CLUB_IDENTITY.contacts.linkedinUrl,
                  external: true,
                  icon: <LinkedInBrandIcon className="h-5 w-5" />,
                },
                {
                  label: "YouTube",
                  href: CLUB_IDENTITY.contacts.youtubeUrl,
                  external: true,
                  icon: <YouTubeBrandIcon className="h-5 w-5" />,
                },
                {
                  label: CLUB_IDENTITY.contacts.primaryEmail,
                  href: `mailto:${CLUB_IDENTITY.contacts.primaryEmail}`,
                  external: false,
                  icon: <Mail className="h-5 w-5" />,
                },
                {
                  label: CLUB_IDENTITY.contacts.officialPhone,
                  href: `tel:+88${CLUB_IDENTITY.contacts.officialPhone.replace(/[^\d]/g, "")}`,
                  external: false,
                  icon: <Phone className="h-5 w-5" />,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1ECAD3] text-[#18212C] shadow-lg transition-all duration-200 hover:-translate-y-1.5 hover:scale-110 hover:bg-white hover:text-[#063F38] hover:shadow-[0_12px_26px_-6px_rgba(30,202,211,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d3d3c] cursor-pointer"
                >
                  {item.icon}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#18212C]/95 px-2.5 py-1 text-[11px] font-medium text-white shadow-md opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0"
                  >
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
