"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogOut,
  RefreshCw,
  Sliders,
  Users,
} from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { useCms } from "@/components/CmsProvider";
import { AdminAuthGate } from "@/components/admin/AdminAuthGate";
import { AdminEventsPanel } from "@/components/admin/AdminEventsPanel";
import { AdminBlogsPanel } from "@/components/admin/AdminBlogsPanel";
import { AdminNoticesPanel } from "@/components/admin/AdminNoticesPanel";
import { AdminCommitteesPanel } from "@/components/admin/AdminCommitteesPanel";
import { AdminSiteSectionsPanel } from "@/components/admin/AdminSiteSectionsPanel";
import { AdminPasswordPanel } from "@/components/admin/AdminPasswordPanel";
import type {
  BlogPost,
  CmsEventRecord,
  CmsSiteSettings,
  CommitteeRecord,
  DirectoryMember,
} from "@/lib/cmsTypes";
import type { ClubNoticeItem } from "@/data/notices";
import { cn } from "@/lib/utils";

type AdminNav = "overview" | "events" | "blogs" | "notices" | "committees" | "sections" | "password";

export default function AdminDashboardPage() {
  const cmsFallback = useCms();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<AdminNav>("overview");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const [events, setEvents] = useState<CmsEventRecord[]>(cmsFallback.events);
  const [blogs, setBlogs] = useState<BlogPost[]>(cmsFallback.blogs);
  const [notices, setNotices] = useState<ClubNoticeItem[]>(cmsFallback.notices);
  const [committees, setCommittees] = useState<CommitteeRecord[]>(cmsFallback.committees);
  const [members, setMembers] = useState<DirectoryMember[]>(cmsFallback.members);
  const [settings, setSettings] = useState<CmsSiteSettings>(cmsFallback.settings);
  const [adminEmails, setAdminEmails] = useState<string[]>([]);

  const triggerRevalidate = useCallback(async () => {
    try {
      const supabase = getSupabaseBrowserClient();
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) return;
      await fetch("/api/revalidate", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      // non-fatal; ISR still refreshes automatically
    }
  }, []);

  const loadLiveAdminData = useCallback(
    async (revalidate = false) => {
      setRefreshing(true);
      try {
        const supabase = getSupabaseBrowserClient();
        const [evRes, blRes, noRes, coRes, meRes, seRes, adRes] = await Promise.all([
          supabase.from("events").select("*").order("sort_order", { ascending: true }),
          supabase.from("blogs").select("*").order("sort_order", { ascending: true }).order("published_at", { ascending: false }),
          supabase.from("notices").select("*").order("sort_order", { ascending: true }),
          supabase.from("committees").select("*").order("is_current", { ascending: false }).order("sort_order", { ascending: true }),
          supabase.from("members").select("*").order("sort_order", { ascending: true }),
          supabase.from("site_settings").select("*"),
          supabase.from("admin_users").select("email").order("email", { ascending: true }),
        ]);

        if (evRes.data && evRes.data.length > 0) {
          setEvents(
            evRes.data.map((r: Record<string, unknown>) => ({
              id: String(r.id),
              title: String(r.title || ""),
              date: String(r.date_label || ""),
              eventDate: r.event_date ? String(r.event_date) : null,
              venue: String(r.venue || ""),
              category: (r.category as CmsEventRecord["category"]) || "Workshops & Skills",
              speakerOrPartner: String(r.speaker_or_partner || ""),
              image: String(r.image_url || ""),
              summary: String(r.summary || ""),
              source: String(r.source || ""),
              isFeatured: Boolean(r.is_featured),
              isHeroHighlight: Boolean(r.is_hero_highlight),
              isGallery: Boolean(r.is_gallery),
              sortOrder: Number(r.sort_order ?? 0),
            }))
          );
        }

        if (blRes.data && blRes.data.length > 0) {
          setBlogs(
            blRes.data.map((r: Record<string, unknown>) => ({
              id: String(r.id),
              slug: String(r.slug || ""),
              title: String(r.title || ""),
              excerpt: String(r.excerpt || ""),
              content: String(r.content || ""),
              coverImage: String(r.cover_image || ""),
              authorName: String(r.author_name || ""),
              authorRole: String(r.author_role || ""),
              readTime: String(r.read_time || "4 min read"),
              publishedAt: String(r.published_at || new Date().toISOString()),
              isPublished: Boolean(r.is_published),
              sortOrder: Number(r.sort_order ?? 0),
            }))
          );
        }

        if (noRes.data && noRes.data.length > 0) {
          setNotices(
            noRes.data.map((r: Record<string, unknown>) => ({
              id: String(r.id),
              refNo: String(r.ref_no || ""),
              date: String(r.date_label || ""),
              title: String(r.title || ""),
              section: (r.section as ClubNoticeItem["section"]) || "Official Circular",
              group: (r.notice_group as ClubNoticeItem["group"]) || "newest",
              venue: String(r.venue || ""),
              summary: String(r.summary || ""),
              details: String(r.details || ""),
              actionLabel: String(r.action_label || "View Details"),
              actionHref: String(r.action_href || "/events"),
            }))
          );
        }

        if (coRes.data && coRes.data.length > 0) {
          setCommittees(
            coRes.data.map((r: Record<string, unknown>) => ({
              id: String(r.id),
              title: String(r.title || ""),
              term: String(r.term || ""),
              announcedDate: String(r.announced_date || ""),
              isCurrent: Boolean(r.is_current),
              padImageUrl: String(r.pad_image_url || ""),
              description: String(r.description || ""),
              sortOrder: Number(r.sort_order ?? 0),
            }))
          );
        }

        if (meRes.data && meRes.data.length > 0) {
          setMembers(
            meRes.data.map((r: Record<string, unknown>) => ({
              id: String(r.id),
              clubId: String(r.club_id || ""),
              name: String(r.name || ""),
              position: String(r.position || ""),
              committeeId: r.committee_id ? String(r.committee_id) : null,
              committeeTerm: String(r.committee_term || ""),
              tier: (r.tier as DirectoryMember["tier"]) || "executive-members",
              department: String(r.department || ""),
              faculty: String(r.faculty || ""),
              session: String(r.session || ""),
              photoUrl: String(r.photo_url || ""),
              note: String(r.note || ""),
              memberType: (r.member_type as DirectoryMember["memberType"]) || "general_member",
              sortOrder: Number(r.sort_order ?? 0),
            }))
          );
        }

        if (seRes.data && seRes.data.length > 0) {
          const merged = { ...cmsFallback.settings };
          const mergedMap = merged as unknown as Record<string, unknown>;
          for (const row of seRes.data as { key: keyof CmsSiteSettings; value: unknown }[]) {
            if (row.key in merged && row.value) {
              mergedMap[row.key] = row.value;
            }
          }
          setSettings(merged);
        }

        if (adRes.data) {
          setAdminEmails(adRes.data.map((r: { email: string }) => r.email));
        }

        if (revalidate) {
          await triggerRevalidate();
        }
      } finally {
        setRefreshing(false);
      }
    },
    [cmsFallback.settings, triggerRevalidate]
  );

  useEffect(() => {
    const checkSession = async () => {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data } = await supabase.auth.getSession();
        if (data.session?.user?.email) {
          const { data: isAdmin } = await supabase.rpc("is_gstucc_admin");
          if (isAdmin) {
            setAdminEmail(data.session.user.email);
            await loadLiveAdminData(false);
          }
        }
      } finally {
        setCheckingAuth(false);
      }
    };
    void checkSession();
  }, [loadLiveAdminData]);

  const showStatus = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 5000);
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f6f9f9]">
        <div className="flex items-center gap-2.5 text-sm text-[#17595D]">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Checking admin session...</span>
        </div>
      </div>
    );
  }

  if (!adminEmail) {
    return (
      <AdminAuthGate
        onAuthenticated={(email) => {
          setAdminEmail(email);
          void loadLiveAdminData(false);
        }}
      />
    );
  }

  const navItems: { id: AdminNav; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "events", label: "Events & Photos", icon: Calendar },
    { id: "blogs", label: "Blog Articles", icon: BookOpen },
    { id: "notices", label: "Notice Board", icon: Bell },
    { id: "committees", label: "Committees & Members", icon: Users },
    { id: "sections", label: "All Sections & Settings", icon: Sliders },
    { id: "password", label: "Change Password", icon: KeyRound },
  ];

  return (
    <div className="min-h-screen bg-[#f4f8f7]">
      {/* Admin Top Header */}
      <div className="border-b border-[#CDE0DD] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#17595D]">
              GSTU Career Club · Live Backend CMS
            </p>
            <h1 className="font-[family-name:var(--font-lexend)] text-lg sm:text-xl font-bold text-[#232935]">
              Control Panel{" "}
              <span className="text-xs font-normal text-[#4A5A6A]">({adminEmail})</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={async () => {
                await loadLiveAdminData(true);
                showStatus("Live website cache refreshed!");
              }}
              disabled={refreshing}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] px-3.5 py-2 text-xs font-semibold text-[#232935] hover:border-[#17595D] hover:text-[#17595D] cursor-pointer"
            >
              <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin")} />
              <span>Sync Live Cache</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#17595D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#063F38] transition-colors"
            >
              <span>View Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={async () => {
                await getSupabaseBrowserClient().auth.signOut();
                setAdminEmail(null);
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {statusMessage && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-[#17595D]/35 bg-[#E7F1EF] px-4 py-3 text-xs sm:text-sm font-medium text-[#063F38]">
            <CheckCircle2 className="h-4 w-4 text-[#17595D] shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 rounded-2xl border border-[#CDE0DD] bg-white p-2.5 shadow-2xs">
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                      active
                        ? "bg-[#063F38] text-white shadow-xs"
                        : "text-[#232935] hover:bg-[#E7F1EF] hover:text-[#17595D]"
                    )}
                  >
                    <Icon className={cn("h-4 w-4", active ? "text-[#1ECAD3]" : "text-[#17595D]")} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Workspace */}
          <div className="lg:col-span-9 min-w-0">
            {activeNav === "overview" && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { label: "Total Events", value: events.length, nav: "events" as AdminNav },
                    { label: "Blog Articles", value: blogs.length, nav: "blogs" as AdminNav },
                    { label: "Official Notices", value: notices.length, nav: "notices" as AdminNav },
                    { label: "Committee Terms", value: committees.length, nav: "committees" as AdminNav },
                    { label: "Directory Members", value: members.length, nav: "committees" as AdminNav },
                    { label: "Editable Sections", value: "All 11", nav: "sections" as AdminNav },
                  ].map((card) => (
                    <button
                      key={card.label}
                      type="button"
                      onClick={() => setActiveNav(card.nav)}
                      className="rounded-2xl border border-[#CDE0DD] bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#17595D] hover:shadow-md cursor-pointer"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#17595D]">
                        {card.label}
                      </p>
                      <p className="mt-2 font-[family-name:var(--font-lexend)] text-3xl font-extrabold text-[#232935]">
                        {card.value}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl border border-[#CDE0DD] bg-white p-6 space-y-3">
                  <h2 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
                    Quick Guide — Full Website Control
                  </h2>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#4A5A6A] list-disc pl-5">
                    <li>
                      <strong className="text-[#232935]">Events &amp; Photos:</strong> Upload new events &amp; photos anytime — they automatically appear at the top of <em>Recent Events</em>, <em>All Events</em>, and optionally the Hero Marquee.
                    </li>
                    <li>
                      <strong className="text-[#232935]">Blog Articles:</strong> Write and publish articles displayed right between Wings and Collaborations on the homepage and at <code>/blog</code>.
                    </li>
                    <li>
                      <strong className="text-[#232935]">Committees &amp; Find Membership:</strong> Add previous committees (with official letterhead pad images) and bulk-import member lists that become instantly searchable in <em>Find Membership</em>.
                    </li>
                    <li>
                      <strong className="text-[#232935]">All Sections &amp; Settings:</strong> Edit Hero text &amp; buttons, Stats, About Club &amp; GSTU, Six Wings, Roadmap Initiatives, Collaborations, Contact Info, Social URLs, Navbar, Footer, and authorized Admin Emails.
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeNav === "events" && (
              <AdminEventsPanel
                events={events}
                onReload={() => loadLiveAdminData(true)}
                onStatus={showStatus}
              />
            )}

            {activeNav === "blogs" && (
              <AdminBlogsPanel
                blogs={blogs}
                onReload={() => loadLiveAdminData(true)}
                onStatus={showStatus}
              />
            )}

            {activeNav === "notices" && (
              <AdminNoticesPanel
                notices={notices}
                onReload={() => loadLiveAdminData(true)}
                onStatus={showStatus}
              />
            )}

            {activeNav === "committees" && (
              <AdminCommitteesPanel
                committees={committees}
                members={members}
                onReload={() => loadLiveAdminData(true)}
                onStatus={showStatus}
              />
            )}

            {activeNav === "sections" && (
              <AdminSiteSectionsPanel
                initialSettings={settings}
                adminEmails={adminEmails}
                onReload={() => loadLiveAdminData(true)}
                onStatus={showStatus}
              />
            )}

            {activeNav === "password" && (
              <AdminPasswordPanel
                adminEmail={adminEmail}
                onStatus={showStatus}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
