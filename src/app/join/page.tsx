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
import { CLUB_IDENTITY, CLUB_WINGS } from "@/data/organization";
import { JOIN_CLUB_GOOGLE_FORM_URL } from "@/lib/clubChatbotEngine";

export const metadata: Metadata = {
  title: "Join the Club",
  description:
    "Join GSTU Career Club via the official membership Google Form or reach our Facebook desk.",
};

export default function JoinClubPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Open Student Membership · Join and Grow With Us"
        title="Join"
        accent="GSTU Career Club"
        description="Take your next step toward career readiness, public speaking, research, entrepreneurship, and corporate networking across six specialized constitutional wings."
        breadcrumb="Join the Club"
      />

      <section className="bg-[#E7F1EF]/55 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left Column: Club Membership Overview & Verified Contact Info */}
            <div className="min-w-0 space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#CDE0DD] bg-white p-7 shadow-xs space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#17595D]">
                    Club Information &amp; Benefits
                  </p>
                  <h2 className="mt-1 font-[family-name:var(--font-lexend)] text-2xl font-bold text-[#232935]">
                    GSTU Career Club (GSTUCC)
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A6A]">
                    Non-profit, non-political student career development organization empowering{" "}
                    <strong className="text-[#232935]">5,000+ members</strong> and{" "}
                    <strong className="text-[#232935]">3,000+ alumni</strong> since{" "}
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
                    <span className="font-medium text-[#232935] break-all">
                      {CLUB_IDENTITY.contacts.primaryEmail}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#E7F1EF] p-2 text-[#17595D]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-[#232935]">
                      {CLUB_IDENTITY.contacts.officialPhone} / {CLUB_IDENTITY.contacts.pagePhone}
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
            </div>

            {/* Right Column: Clean Join Our Club Card (Official Google Form + Contact Through Our Facebook Page) */}
            <div className="min-w-0 lg:col-span-7">
              <div className="rounded-3xl border border-[#CDE0DD] bg-white p-7 sm:p-8 shadow-sm">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#17595D]">
                  <Users className="h-4 w-4" />
                  <span>Official Membership Application</span>
                </div>
                <h2 className="mt-1.5 font-[family-name:var(--font-lexend)] text-2xl sm:text-3xl font-bold text-[#232935]">
                  Join Our Club
                </h2>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A5A6A]">
                  Ready to become a General Member of GSTU Career Club? Complete our official online Google Membership Form below or knock directly on our official Facebook page.
                </p>

                <div className="mt-6 space-y-4">
                  {/* Action 1: Official Google Membership Form */}
                  <a
                    href={JOIN_CLUB_GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#17595D]/35 bg-[#E7F1EF]/65 p-5 transition-all hover:border-[#17595D] hover:bg-[#E7F1EF] hover:shadow-md cursor-pointer"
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
                          docs.google.com/forms/d/e/1FAIpQLScPCJRezxyo2ghYlz...
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#17595D] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm group-hover:bg-[#063F38] transition-colors shrink-0">
                      <span>Open Google Form</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>

                  {/* Action 2: Contact Through Our Facebook Page */}
                  <a
                    href={CLUB_IDENTITY.contacts.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#CDE0DD] bg-[#f7fbfa] p-5 transition-all hover:border-[#17595D] hover:bg-[#E7F1EF]/55 hover:shadow-md cursor-pointer"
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
                    <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#232935] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm group-hover:bg-[#17595D] transition-colors shrink-0">
                      <span>Knock on Facebook Page</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
