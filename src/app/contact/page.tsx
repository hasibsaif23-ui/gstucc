import React from "react";
import type { Metadata } from "next";
import {
  ExternalLink,
  Handshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { BrandDotGrid4x4 } from "@/components/BrandMotifs";
import { ScrollReveal, SpotlightCard } from "@/components/MotionPrimitives";
import { CLUB_IDENTITY } from "@/data/organization";

export const metadata: Metadata = {
  title: "Collaborate & Contact",
  description:
    "Collaborate with GSTU Career Club directly through Gmail or our official Facebook page.",
};

export default function ContactPage() {
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CLUB_IDENTITY.contacts.primaryEmail
  )}&su=${encodeURIComponent("Collaboration with GSTU Career Club")}`;

  return (
    <div>
      <PageHeader
        eyebrow="Partnerships & Contact"
        title="Collaborate &"
        accent="Connect With Us"
        description="Get in touch with GSTU Career Club via Gmail or our official Facebook page for corporate workshops, sponsorships, hiring sessions, and inter-university club collaborations."
        breadcrumb="Contact & Collaborate"
      />

      <section className="relative bg-[#E7F1EF]/55 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left Column: Official Channels */}
            <ScrollReveal className="min-w-0 space-y-6 lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#CDE0DD] bg-white p-7 shadow-xs space-y-6">
                <BrandDotGrid4x4 className="top-5 right-5 h-10 w-10 opacity-40" variant="light" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#17595D]">
                    Contact Directory
                  </p>
                  <h2 className="mt-1 font-[family-name:var(--font-lexend)] text-2xl font-bold text-[#232935]">
                    Official Channels
                  </h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-[#E7F1EF] p-2.5 text-[#17595D]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-slate-500">PRIMARY OFFICIAL GMAIL</p>
                      <a
                        href={gmailComposeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#232935] hover:text-[#17595D] cursor-pointer break-all"
                      >
                        {CLUB_IDENTITY.contacts.primaryEmail}
                      </a>
                      <p className="mt-1.5 font-mono text-xs text-slate-500">UNIVERSITY EMAIL</p>
                      <a
                        href={`mailto:${CLUB_IDENTITY.contacts.universityEmail}`}
                        className="font-semibold text-[#232935] hover:text-[#17595D] cursor-pointer break-all"
                      >
                        {CLUB_IDENTITY.contacts.universityEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-[#E7F1EF] p-2.5 text-[#17595D]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-slate-500">CONTACT NUMBERS</p>
                      <p className="font-semibold text-[#232935]">
                        <a
                          href={`tel:${CLUB_IDENTITY.contacts.officialPhone.replace(/[^+\d]/g, "")}`}
                          className="hover:text-[#17595D] transition-colors"
                        >
                          {CLUB_IDENTITY.contacts.officialPhone}
                        </a>{" "}
                        <span className="text-xs font-normal text-slate-500">(Executive Desk)</span>
                      </p>
                      <p className="font-semibold text-[#232935]">
                        <a
                          href={`tel:+88${CLUB_IDENTITY.contacts.pagePhone.replace(/[^\d]/g, "")}`}
                          className="hover:text-[#17595D] transition-colors"
                        >
                          {CLUB_IDENTITY.contacts.pagePhone}
                        </a>{" "}
                        <span className="text-xs font-normal text-slate-500">(Facebook Desk)</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-[#E7F1EF] p-2.5 text-[#17595D]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-slate-500">CAMPUS ADDRESS</p>
                      <p className="font-medium text-[#232935]">{CLUB_IDENTITY.contacts.location}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#E7F1EF] pt-5 space-y-2.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Follow Us Online
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={CLUB_IDENTITY.contacts.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#232935] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17595D] transition-colors cursor-pointer"
                    >
                      <span>Facebook Page ({CLUB_IDENTITY.contacts.facebookFollowers})</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={CLUB_IDENTITY.contacts.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#CDE0DD] bg-white px-4 py-2 text-xs font-semibold text-[#232935] hover:border-[#17595D] hover:text-[#17595D] transition-colors cursor-pointer"
                    >
                      <span>YouTube Channel</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: Clean Collaborate with GSTUCC Card (Contact through Gmail + Contact through Facebook Page) */}
            <ScrollReveal delay={0.08} className="min-w-0 lg:col-span-7">
              <SpotlightCard className="rounded-3xl border border-[#CDE0DD] bg-white p-7 sm:p-8 shadow-sm">
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#17595D]">
                    <Handshake className="h-4 w-4" />
                    <span>Corporate &amp; Club Partnerships</span>
                  </div>
                  <h2 className="mt-1.5 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#232935]">
                    Collaborate with GSTUCC
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A5A6A]">
                    Want to host a campus hiring drive, skill workshop, sponsorship, or joint inter-university summit with us? Reach our team directly on Gmail or Facebook below.
                  </p>

                  <div className="mt-6 space-y-4">
                    {/* Action 1: Contact through Gmail */}
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#17595D]/35 bg-[#E7F1EF]/65 p-5 transition-all hover:-translate-y-0.5 hover:border-[#17595D] hover:bg-[#E7F1EF] hover:shadow-md cursor-pointer"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#17595D] text-white shadow-sm">
                          <Mail className="h-6 w-6" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935] group-hover:text-[#17595D] transition-colors">
                            Contact through Gmail
                          </p>
                          <p className="mt-0.5 text-xs text-[#4A5A6A] truncate">
                            {CLUB_IDENTITY.contacts.primaryEmail} · Partnership Desk
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#17595D] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm group-hover:bg-[#063F38] transition-colors shrink-0">
                        <span>Open Gmail</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </a>

                    {/* Action 2: Contact through Facebook Page */}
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
                            Contact through Facebook Page
                          </p>
                          <p className="mt-0.5 text-xs text-[#4A5A6A] truncate">
                            facebook.com/bsmrstucc.org · {CLUB_IDENTITY.contacts.facebookFollowers}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#232935] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm group-hover:bg-[#17595D] transition-colors shrink-0">
                        <span>Open Facebook Page</span>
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
