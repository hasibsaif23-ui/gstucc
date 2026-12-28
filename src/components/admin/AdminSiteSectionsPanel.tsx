"use client";

import React, { useState } from "react";
import { Loader2, Plus, Save, Shield, Trash2 } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { CmsSiteSettings } from "@/lib/cmsTypes";

type SectionTab =
  | "hero_stats"
  | "about"
  | "wings"
  | "roadmap"
  | "partners"
  | "contact_cta"
  | "admins";

export function AdminSiteSectionsPanel({
  initialSettings,
  adminEmails,
  onReload,
  onStatus,
}: {
  initialSettings: CmsSiteSettings;
  adminEmails: string[];
  onReload: () => Promise<void>;
  onStatus: (msg: string) => void;
}) {
  const [settings, setSettings] = useState<CmsSiteSettings>(initialSettings);
  const [tab, setTab] = useState<SectionTab>("hero_stats");
  const [saving, setSaving] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState("");

  const saveKey = async <K extends keyof CmsSiteSettings>(key: K, value: CmsSiteSettings[K], label: string) => {
    setSaving(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const { error } = await supabase.from("site_settings").upsert({
        key,
        value,
        updated_at: new Date().toISOString(),
      });
      if (error) throw error;
      await onReload();
      onStatus(`${label} saved & updated live.`);
    } catch (err) {
      onStatus(`Error saving ${label}: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newAdminEmail.trim().toLowerCase();
    if (!clean) return;
    setSaving(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const { error } = await supabase.from("admin_users").upsert({ email: clean, role: "admin" });
      if (error) throw error;
      setNewAdminEmail("");
      await onReload();
      onStatus(`Authorized admin ${clean}.`);
    } catch (err) {
      onStatus(`Error adding admin: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveAdmin = async (email: string) => {
    if (adminEmails.length <= 1) {
      onStatus("Cannot remove the last remaining admin account.");
      return;
    }
    if (!window.confirm(`Remove admin access for ${email}?`)) return;
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("admin_users").delete().eq("email", email);
    if (error) {
      onStatus(`Error removing admin: ${error.message}`);
      return;
    }
    await onReload();
    onStatus(`Removed admin access for ${email}.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-lexend)] text-xl font-bold text-[#232935]">
          Website Sections, Buttons, Text &amp; Media Controls
        </h2>
        <p className="text-xs text-[#4A5A6A]">
          Edit every section headline, paragraph, button label, link, statistic, wing, roadmap initiative, partner logo, contact info, and footer copy.
        </p>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-1.5 border-b border-[#CDE0DD] pb-3">
        {[
          { id: "hero_stats", label: "Hero & Stats" },
          { id: "about", label: "About Club & GSTU" },
          { id: "wings", label: "Six Wings" },
          { id: "roadmap", label: "Upcoming Roadmap" },
          { id: "partners", label: "Collaborations" },
          { id: "contact_cta", label: "Contact, CTA, Navbar & Footer" },
          { id: "admins", label: "Admin Access" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as SectionTab)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              tab === t.id
                ? "bg-[#17595D] text-white"
                : "bg-[#E7F1EF]/70 text-[#232935] hover:bg-[#E7F1EF]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: HERO & STATS */}
      {tab === "hero_stats" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#CDE0DD] bg-white p-5 space-y-4">
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              Hero Banner Headline &amp; Buttons
            </h3>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Badge Text</label>
                <input
                  value={settings.hero.eyebrowBadge}
                  onChange={(e) =>
                    setSettings({ ...settings, hero: { ...settings.hero, eyebrowBadge: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Eyebrow Label</label>
                <input
                  value={settings.hero.eyebrowLabel}
                  onChange={(e) =>
                    setSettings({ ...settings, hero: { ...settings.hero, eyebrowLabel: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Headline Line 1</label>
                <input
                  value={settings.hero.headlineLine1}
                  onChange={(e) =>
                    setSettings({ ...settings, hero: { ...settings.hero, headlineLine1: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Accent Word</label>
                  <input
                    value={settings.hero.headlineAccent}
                    onChange={(e) =>
                      setSettings({ ...settings, hero: { ...settings.hero, headlineAccent: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Ending Words</label>
                  <input
                    value={settings.hero.headlineEnd}
                    onChange={(e) =>
                      setSettings({ ...settings, hero: { ...settings.hero, headlineEnd: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold">Subtitle Line 1</label>
                <input
                  value={settings.hero.subtitleLine1}
                  onChange={(e) =>
                    setSettings({ ...settings, hero: { ...settings.hero, subtitleLine1: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold">Subtitle Line 2</label>
                <input
                  value={settings.hero.subtitleLine2}
                  onChange={(e) =>
                    setSettings({ ...settings, hero: { ...settings.hero, subtitleLine2: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Primary Button Text</label>
                <input
                  value={settings.hero.primaryCtaLabel}
                  onChange={(e) =>
                    setSettings({ ...settings, hero: { ...settings.hero, primaryCtaLabel: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Primary Button Link</label>
                <input
                  value={settings.hero.primaryCtaHref}
                  onChange={(e) =>
                    setSettings({ ...settings, hero: { ...settings.hero, primaryCtaHref: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Secondary Button Text</label>
                <input
                  value={settings.hero.secondaryCtaLabel}
                  onChange={(e) =>
                    setSettings({ ...settings, hero: { ...settings.hero, secondaryCtaLabel: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Secondary Button Link</label>
                <input
                  value={settings.hero.secondaryCtaHref}
                  onChange={(e) =>
                    setSettings({ ...settings, hero: { ...settings.hero, secondaryCtaHref: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>
            <button
              type="button"
              disabled={saving}
              onClick={() => void saveKey("hero", settings.hero, "Hero section")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Save Hero Section</span>
            </button>
          </div>

          <div className="rounded-2xl border border-[#CDE0DD] bg-white p-5 space-y-4">
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              Impact Statistics (5,000+ / 3,000+ / 500+ / 50+)
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {settings.stats.map((st, idx) => (
                <div key={st.id} className="rounded-xl border border-[#E7F1EF] bg-[#f8fbfa] p-3.5 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={st.label}
                      onChange={(e) => {
                        const next = [...settings.stats];
                        next[idx] = { ...st, label: e.target.value };
                        setSettings({ ...settings, stats: next });
                      }}
                      placeholder="Label"
                      className="rounded-lg border border-[#CDE0DD] bg-white px-2.5 py-1.5 text-xs font-semibold"
                    />
                    <input
                      type="number"
                      value={st.numericTarget}
                      onChange={(e) => {
                        const num = Number(e.target.value) || 0;
                        const next = [...settings.stats];
                        next[idx] = {
                          ...st,
                          numericTarget: num,
                          value: `${num.toLocaleString()}${st.suffix}`,
                        };
                        setSettings({ ...settings, stats: next });
                      }}
                      className="rounded-lg border border-[#CDE0DD] bg-white px-2.5 py-1.5 text-xs font-mono"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={st.caption}
                    onChange={(e) => {
                      const next = [...settings.stats];
                      next[idx] = { ...st, caption: e.target.value };
                      setSettings({ ...settings, stats: next });
                    }}
                    className="w-full rounded-lg border border-[#CDE0DD] bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              disabled={saving}
              onClick={() => void saveKey("stats", settings.stats, "Statistics")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Statistics</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: ABOUT CLUB & GSTU */}
      {tab === "about" && (
        <div className="rounded-2xl border border-[#CDE0DD] bg-white p-5 space-y-4">
          <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
            About GSTU Career Club &amp; About GSTU
          </h3>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold">Club Tagline</label>
              <input
                value={settings.about.tagline}
                onChange={(e) =>
                  setSettings({ ...settings, about: { ...settings.about, tagline: e.target.value } })
                }
                className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">Founded Date</label>
              <input
                value={settings.about.foundedDate}
                onChange={(e) =>
                  setSettings({ ...settings, about: { ...settings.about, foundedDate: e.target.value } })
                }
                className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <ImageUploadField
            label="About Club Group Photo"
            value={settings.about.aboutPhoto}
            onChange={(url) =>
              setSettings({ ...settings, about: { ...settings.about, aboutPhoto: url } })
            }
            folder="about"
          />

          <div className="space-y-1">
            <label className="text-xs font-semibold">About GSTU Career Club Description</label>
            <textarea
              rows={3}
              value={settings.about.aboutText}
              onChange={(e) =>
                setSettings({ ...settings, about: { ...settings.about, aboutText: e.target.value } })
              }
              className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold">Vision Quote</label>
            <textarea
              rows={2}
              value={settings.about.visionQuote}
              onChange={(e) =>
                setSettings({ ...settings, about: { ...settings.about, visionQuote: e.target.value } })
              }
              className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
            />
          </div>

          <ImageUploadField
            label="About GSTU Campus Photo"
            value={settings.about.gstuCampusImage}
            onChange={(url) =>
              setSettings({ ...settings, about: { ...settings.about, gstuCampusImage: url } })
            }
            folder="about"
          />

          <div className="space-y-1">
            <label className="text-xs font-semibold">About GSTU Paragraphs (blank line separates paragraphs)</label>
            <textarea
              rows={5}
              value={settings.about.gstuParagraphs.join("\n\n")}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  about: {
                    ...settings.about,
                    gstuParagraphs: e.target.value
                      .split(/\n{2,}/)
                      .map((p) => p.trim())
                      .filter(Boolean),
                  },
                })
              }
              className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
            />
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={() => void saveKey("about", settings.about, "About section")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save About Section</span>
          </button>
        </div>
      )}

      {/* TAB 3: WINGS */}
      {tab === "wings" && (
        <div className="rounded-2xl border border-[#CDE0DD] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              Specialized Wings ({settings.wingsSection.wings.length})
            </h3>
            <button
              type="button"
              onClick={() =>
                setSettings({
                  ...settings,
                  wingsSection: {
                    ...settings.wingsSection,
                    wings: [
                      ...settings.wingsSection.wings,
                      {
                        code: `W.0${settings.wingsSection.wings.length + 1}`,
                        name: "New Wing",
                        sourceLabel: "GSTU Career Club Wing",
                        status: "Active Wing",
                        focus: "",
                        highlights: [],
                        image: "/images/events/club_banner_group.webp",
                      },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 rounded-xl bg-[#E7F1EF] px-3 py-1.5 text-xs font-semibold text-[#17595D] hover:bg-[#17595D] hover:text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Wing</span>
            </button>
          </div>

          <div className="space-y-4">
            {settings.wingsSection.wings.map((w, idx) => (
              <div key={`${w.code}-${idx}`} className="rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#17595D]">{w.code}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = settings.wingsSection.wings.filter((_, i) => i !== idx);
                      setSettings({
                        ...settings,
                        wingsSection: { ...settings.wingsSection, wings: next },
                      });
                    }}
                    className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <input
                    value={w.name}
                    onChange={(e) => {
                      const next = [...settings.wingsSection.wings];
                      next[idx] = { ...w, name: e.target.value };
                      setSettings({ ...settings, wingsSection: { ...settings.wingsSection, wings: next } });
                    }}
                    placeholder="Wing Name"
                    className="rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs font-semibold"
                  />
                  <input
                    value={w.status}
                    onChange={(e) => {
                      const next = [...settings.wingsSection.wings];
                      next[idx] = { ...w, status: e.target.value };
                      setSettings({ ...settings, wingsSection: { ...settings.wingsSection, wings: next } });
                    }}
                    placeholder="Status"
                    className="rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={w.focus}
                  onChange={(e) => {
                    const next = [...settings.wingsSection.wings];
                    next[idx] = { ...w, focus: e.target.value };
                    setSettings({ ...settings, wingsSection: { ...settings.wingsSection, wings: next } });
                  }}
                  placeholder="Wing Focus Description"
                  className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
                />
                <ImageUploadField
                  label="Wing Showcase Photo"
                  value={w.image || ""}
                  onChange={(url) => {
                    const next = [...settings.wingsSection.wings];
                    next[idx] = { ...w, image: url };
                    setSettings({ ...settings, wingsSection: { ...settings.wingsSection, wings: next } });
                  }}
                  folder="wings"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={() => void saveKey("wingsSection", settings.wingsSection, "Wings section")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Wings Section</span>
          </button>
        </div>
      )}

      {/* TAB 4: UPCOMING ROADMAP */}
      {tab === "roadmap" && (
        <div className="rounded-2xl border border-[#CDE0DD] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              Upcoming Initiatives ({settings.roadmap.timeline.length})
            </h3>
            <button
              type="button"
              onClick={() =>
                setSettings({
                  ...settings,
                  roadmap: {
                    ...settings.roadmap,
                    timeline: [
                      {
                        id: `rm-${Date.now().toString(36)}`,
                        date: "Upcoming",
                        pillar: "Club Initiative",
                        title: "New Upcoming Event",
                        format: "Campus Program",
                        description: "",
                      },
                      ...settings.roadmap.timeline,
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 rounded-xl bg-[#E7F1EF] px-3 py-1.5 text-xs font-semibold text-[#17595D] hover:bg-[#17595D] hover:text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Initiative</span>
            </button>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {settings.roadmap.timeline.map((item, idx) => (
              <div key={item.id} className="rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={item.date}
                    onChange={(e) => {
                      const next = [...settings.roadmap.timeline];
                      next[idx] = { ...item, date: e.target.value };
                      setSettings({ ...settings, roadmap: { ...settings.roadmap, timeline: next } });
                    }}
                    className="w-40 rounded-lg border border-[#CDE0DD] bg-white px-2.5 py-1 text-xs font-mono text-[#17595D]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = settings.roadmap.timeline.filter((_, i) => i !== idx);
                      setSettings({ ...settings, roadmap: { ...settings.roadmap, timeline: next } });
                    }}
                    className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
                <input
                  value={item.title}
                  onChange={(e) => {
                    const next = [...settings.roadmap.timeline];
                    next[idx] = { ...item, title: e.target.value };
                    setSettings({ ...settings, roadmap: { ...settings.roadmap, timeline: next } });
                  }}
                  className="w-full rounded-lg border border-[#CDE0DD] bg-white px-2.5 py-1.5 text-xs font-semibold"
                />
                <textarea
                  rows={2}
                  value={item.description}
                  onChange={(e) => {
                    const next = [...settings.roadmap.timeline];
                    next[idx] = { ...item, description: e.target.value };
                    setSettings({ ...settings, roadmap: { ...settings.roadmap, timeline: next } });
                  }}
                  className="w-full rounded-lg border border-[#CDE0DD] bg-white px-2.5 py-1.5 text-xs"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={() => void saveKey("roadmap", settings.roadmap, "Roadmap initiatives")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Upcoming Roadmap</span>
          </button>
        </div>
      )}

      {/* TAB 5: COLLABORATIONS & PARTNERS */}
      {tab === "partners" && (
        <div className="rounded-2xl border border-[#CDE0DD] bg-white p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              Corporate &amp; Club Collaborations
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setSettings({
                    ...settings,
                    partners: {
                      ...settings.partners,
                      companies: [
                        {
                          id: `co-${Date.now().toString(36)}`,
                          name: "New Company Partner",
                          category: "Corporate Partner",
                          logo: "",
                          verifiedContext: "GSTUCC Collaboration",
                        },
                        ...settings.partners.companies,
                      ],
                    },
                  })
                }
                className="inline-flex items-center gap-1 rounded-xl bg-[#E7F1EF] px-3 py-1.5 text-xs font-semibold text-[#17595D] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Company</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setSettings({
                    ...settings,
                    partners: {
                      ...settings.partners,
                      clubs: [
                        {
                          id: `cl-${Date.now().toString(36)}`,
                          name: "New Club Partner",
                          category: "University Club",
                          logo: "",
                          verifiedContext: "Inter-University Alliance",
                        },
                        ...settings.partners.clubs,
                      ],
                    },
                  })
                }
                className="inline-flex items-center gap-1 rounded-xl bg-[#E7F1EF] px-3 py-1.5 text-xs font-semibold text-[#17595D] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Club</span>
              </button>
            </div>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            <p className="font-mono text-[11px] uppercase text-[#17595D] font-semibold">
              Companies ({settings.partners.companies.length})
            </p>
            {settings.partners.companies.map((p, idx) => (
              <div key={p.id} className="rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    value={p.name}
                    onChange={(e) => {
                      const next = [...settings.partners.companies];
                      next[idx] = { ...p, name: e.target.value };
                      setSettings({ ...settings, partners: { ...settings.partners, companies: next } });
                    }}
                    className="flex-1 rounded-lg border border-[#CDE0DD] bg-white px-2.5 py-1.5 text-xs font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = settings.partners.companies.filter((_, i) => i !== idx);
                      setSettings({ ...settings, partners: { ...settings.partners, companies: next } });
                    }}
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <ImageUploadField
                  label="Partner Logo"
                  value={p.logo}
                  onChange={(url) => {
                    const next = [...settings.partners.companies];
                    next[idx] = { ...p, logo: url };
                    setSettings({ ...settings, partners: { ...settings.partners, companies: next } });
                  }}
                  folder="partners"
                />
              </div>
            ))}

            <p className="pt-2 font-mono text-[11px] uppercase text-[#17595D] font-semibold">
              Clubs ({settings.partners.clubs.length})
            </p>
            {settings.partners.clubs.map((p, idx) => (
              <div key={p.id} className="rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    value={p.name}
                    onChange={(e) => {
                      const next = [...settings.partners.clubs];
                      next[idx] = { ...p, name: e.target.value };
                      setSettings({ ...settings, partners: { ...settings.partners, clubs: next } });
                    }}
                    className="flex-1 rounded-lg border border-[#CDE0DD] bg-white px-2.5 py-1.5 text-xs font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = settings.partners.clubs.filter((_, i) => i !== idx);
                      setSettings({ ...settings, partners: { ...settings.partners, clubs: next } });
                    }}
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <ImageUploadField
                  label="Club Logo"
                  value={p.logo}
                  onChange={(url) => {
                    const next = [...settings.partners.clubs];
                    next[idx] = { ...p, logo: url };
                    setSettings({ ...settings, partners: { ...settings.partners, clubs: next } });
                  }}
                  folder="clubs"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={() => void saveKey("partners", settings.partners, "Collaborations")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Collaborations</span>
          </button>
        </div>
      )}

      {/* TAB 6: CONTACT, CTA, NAVBAR & FOOTER */}
      {tab === "contact_cta" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#CDE0DD] bg-white p-5 space-y-4">
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              Contact Details, Social Links &amp; Membership Form URL
            </h3>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold">Campus Address</label>
                <input
                  value={settings.contact.location}
                  onChange={(e) =>
                    setSettings({ ...settings, contact: { ...settings.contact, location: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Official Email</label>
                <input
                  value={settings.contact.primaryEmail}
                  onChange={(e) =>
                    setSettings({ ...settings, contact: { ...settings.contact, primaryEmail: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Official Phone</label>
                <input
                  value={settings.contact.officialPhone}
                  onChange={(e) =>
                    setSettings({ ...settings, contact: { ...settings.contact, officialPhone: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Facebook Page URL</label>
                <input
                  value={settings.contact.facebookUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, contact: { ...settings.contact, facebookUrl: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">LinkedIn URL</label>
                <input
                  value={settings.contact.linkedinUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, contact: { ...settings.contact, linkedinUrl: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">YouTube URL</label>
                <input
                  value={settings.contact.youtubeUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, contact: { ...settings.contact, youtubeUrl: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Join the Club Google Form URL</label>
                <input
                  value={settings.contact.joinFormUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, contact: { ...settings.contact, joinFormUrl: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>
            <button
              type="button"
              disabled={saving}
              onClick={() => void saveKey("contact", settings.contact, "Contact & social links")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Contact &amp; Links</span>
            </button>
          </div>

          <div className="rounded-2xl border border-[#CDE0DD] bg-white p-5 space-y-4">
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              Bottom CTA Banner, Navbar Button &amp; Footer Text
            </h3>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold">CTA Headline</label>
                <input
                  value={settings.ctaBanner.title}
                  onChange={(e) =>
                    setSettings({ ...settings, ctaBanner: { ...settings.ctaBanner, title: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold">CTA Description</label>
                <textarea
                  rows={2}
                  value={settings.ctaBanner.description}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      ctaBanner: { ...settings.ctaBanner, description: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">CTA Primary Button Text</label>
                <input
                  value={settings.ctaBanner.primaryBtnLabel}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      ctaBanner: { ...settings.ctaBanner, primaryBtnLabel: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">CTA Secondary Button Text</label>
                <input
                  value={settings.ctaBanner.secondaryBtnLabel}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      ctaBanner: { ...settings.ctaBanner, secondaryBtnLabel: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Navbar Join Button Text</label>
                <input
                  value={settings.navbar.joinBtnLabel}
                  onChange={(e) =>
                    setSettings({ ...settings, navbar: { ...settings.navbar, joinBtnLabel: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Footer Motto Line</label>
                <input
                  value={settings.footer.mottoLine}
                  onChange={(e) =>
                    setSettings({ ...settings, footer: { ...settings.footer, mottoLine: e.target.value } })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={async () => {
                  await saveKey("ctaBanner", settings.ctaBanner, "CTA banner");
                  await saveKey("navbar", settings.navbar, "Navbar button");
                  await saveKey("footer", settings.footer, "Footer copy");
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Save CTA, Navbar &amp; Footer</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: ADMIN ACCESS */}
      {tab === "admins" && (
        <div className="rounded-2xl border border-[#CDE0DD] bg-white p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#17595D]">
            <Shield className="h-5 w-5" />
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              Authorized Club Administrators
            </h3>
          </div>
          <p className="text-xs text-[#4A5A6A]">
            Only emails listed here can sign in and edit website content, upload media, or manage committees.
          </p>

          <form onSubmit={handleAddAdmin} className="flex gap-2">
            <input
              type="email"
              required
              value={newAdminEmail}
              onChange={(e) => setNewAdminEmail(e.target.value)}
              placeholder="executive@example.com"
              className="flex-1 rounded-xl border border-[#CDE0DD] px-3 py-2 text-xs"
            />
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#17595D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#063F38] cursor-pointer"
            >
              Add Admin
            </button>
          </form>

          <div className="divide-y divide-[#E7F1EF] rounded-xl border border-[#E7F1EF]">
            {adminEmails.map((em) => (
              <div key={em} className="flex items-center justify-between px-4 py-2.5 text-xs">
                <span className="font-mono text-[#232935]">{em}</span>
                <button
                  type="button"
                  onClick={() => void handleRemoveAdmin(em)}
                  className="text-red-600 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
