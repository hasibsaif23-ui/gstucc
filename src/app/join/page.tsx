import React from "react";
import type { Metadata } from "next";
import {
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { BrandDotGrid4x4 } from "@/components/BrandMotifs";
import { ScrollReveal, SpotlightCard } from "@/components/MotionPrimitives";
import { CLUB_IDENTITY, CLUB_WINGS } from "@/data/organization";
import { JOIN_CLUB_GOOGLE_FORM_URL } from "@/lib/clubChatbotEngine";

export const metadata: Metadata = {
  title: "Join the Club",
  description:
    "Apply to become a General Member of GSTU Career Club via our official Google Form or message us on Facebook.",
};

export default function JoinClubPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Open Student Membership · Join and Grow With Us"
        title="Join"
        accent="GSTU Career Club"
        description="Build practical career skills, grow your confidence in public speaking and research, and connect with mentors across six active wings."
        breadcrumb="Join the Club"
      />

      <section className="relative bg-[#E7F1EF]/55 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left Column: Club Membership Overview & Contact Info */}
            <ScrollReveal className="min-w-0 space-y-6 lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#CDE0DD] bg-white p-7 shadow-xs space-y-6">
                <BrandDotGrid4x4 className="top-5 right-5 h-10 w-10 opacity-40" variant="light" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#17595D]">
                    Club Information &amp; Benefits
                  </p>
                  <h2 className="mt-1 font-[family-name:var(--font-lexend)] text-2xl font-bold text-[#232935]">
                    GSTU Career Club (GSTUCC)
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A6A]">
                    A student-led, non-profit community helping{" "}
                    <strong className="text-[#232935]">5,000+ members</strong> and{" "}
                    <strong className="text-[#232935]">3,000+ alumni</strong> build skills and career opportunities since{" "}
                    {CLUB_IDENTITY.foundedDate}.
                  </p>
                </div>

                <div className="space-y-2.5 border-t border-[#E7F1EF] pt-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#17595D]">
                    Access All 6 Specialized Wings
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#232935]">
                    {CLUB_WINGS.map((w) => (
                      <li key={w.code} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#17595D] shrink-0 mt-0.5" />
                        <span>
                          <strong>{w.code}:</strong> {w.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-[#E7F1EF] pt-5 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#E7F1EF] p-2 text-[#17595D]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <a
                      href={`mailto:${CLUB_IDENTITY.contacts.primaryEmail}`}
                      className="font-medium text-[#232935] hover:text-[#17595D] transition-colors break-all"
                    >
                      {CLUB_IDENTITY.contacts.primaryEmail}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#E7F1EF] p-2 text-[#17595D]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-[#232935]">
                      <a
                        href={`tel:${CLUB_IDENTITY.contacts.officialPhone.replace(/[^+\d]/g, "")}`}
                        className="hover:text-[#17595D] transition-colors"
                      >
                        {CLUB_IDENTITY.contacts.officialPhone}
                      </a>{" "}
                      /{" "}
                      <a
                        href={`tel:+88${CLUB_IDENTITY.contacts.pagePhone.replace(/[^\d]/g, "")}`}
                        className="hover:text-[#17595D] transition-colors"
                      >
                        {CLUB_IDENTITY.contacts.pagePhone}
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#E7F1EF] p-2 text-[#17595D]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <span className="text-[#4A5A6A]">{CLUB_IDENTITY.contacts.location}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: Clean Join Our Club Card (Official Google Form + Contact Through Our Facebook Page) */}
            <ScrollReveal delay={0.08} className="min-w-0 lg:col-span-7">
              <SpotlightCard className="rounded-3xl border border-[#CDE0DD] bg-white p-7 sm:p-8 shadow-sm">
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#17595D]">
                    <Users className="h-4 w-4" />
                    <span>Official Membership Application</span>
                  </div>
                  <h2 className="mt-1.5 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#232935]">
                    Join Our Club
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A5A6A]">
                    Ready to become a General Member of GSTU Career Club? Submit our official membership Google Form below, or message our team directly on Facebook if you have any questions.
                  </p>

                  <div className="mt-6 space-y-4">
                    {/* Action 1: Official Google Membership Form */}
                    <a
                      href={JOIN_CLUB_GOOGLE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#17595D]/35 bg-[#E7F1EF]/65 p-5 transition-all hover:-translate-y-0.5 hover:border-[#17595D] hover:bg-[#E7F1EF] hover:shadow-md cursor-pointer"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#17595D] text-white shadow-sm">
                          <FileSpreadsheet className="h-6 w-6" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935] group-hover:text-[#17595D] transition-colors">
                            Official GSTUCC Membership Google Form
                          </p>
                          <p className="mt-0.5 text-xs text-[#4A5A6A] truncate">
                            Apply online in minutes via Google Forms
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#17595D] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm group-hover:bg-[#063F38] transition-colors shrink-0">
                        <span>Open Google Form</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </a>

                    {/* Action 2: Contact Through Our Facebook Page */}
                    <a
                      href={CLUB_IDENTITY.contacts.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#CDE0DD] bg-[#f7fbfa] p-5 transition-all hover:-translate-y-0.5 hover:border-[#17595D] hover:bg-[#E7F1EF]/55 hover:shadow-md cursor-pointer"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#232935] text-[#1ECAD3] shadow-sm">
                          <MessageCircle className="h-6 w-6" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935] group-hover:text-[#17595D] transition-colors">
                            Contact Through Our Facebook Page
                          </p>
                          <p className="mt-0.5 text-xs text-[#4A5A6A] truncate">
                            facebook.com/bsmrstucc.org · {CLUB_IDENTITY.contacts.facebookFollowers}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#232935] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm group-hover:bg-[#17595D] transition-colors shrink-0">
                        <span>Message on Facebook</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
