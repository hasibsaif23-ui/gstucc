"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, Edit2, Loader2, Plus, Save, Trash2, X } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import type { ClubNoticeItem, NoticeGroup, NoticeSection } from "@/data/notices";

const SECTIONS: Exclude<NoticeSection, "All">[] = [
  "Official Circular",
  "GM Recruitment",
  "Program & Seminar",
  "Skill Wings",
  "Competition",
  "Other",
];

const GROUPS: { id: NoticeGroup; label: string }[] = [
  { id: "pinned", label: "Pinned" },
  { id: "newest", label: "Latest" },
  { id: "older", label: "Oldest" },
];

const EMPTY_NOTICE: ClubNoticeItem = {
  id: "",
  refNo: "",
  date: "",
  title: "",
  section: "Official Circular",
  group: "pinned",
  venue: "",
  summary: "",
  details: "",
  actionLabel: "View Details",
  actionHref: "/events",
};

export function AdminNoticesPanel({
  notices,
  onReload,
  onStatus,
}: {
  notices: ClubNoticeItem[];
  onReload: () => Promise<void>;
  onStatus: (msg: string) => void;
}) {
  const [editing, setEditing] = useState<ClubNoticeItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [reorderingId, setReorderingId] = useState<string | null>(null);

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= notices.length) return;
    const reordered = [...notices];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);

    setReorderingId(moved.id);
    try {
      const supabase = getSupabaseBrowserClient();
      await Promise.all(
        reordered.map((n, i) =>
          supabase.from("notices").update({ sort_order: i + 1 }).eq("id", n.id)
        )
      );
      await onReload();
      onStatus(`Moved "${moved.title}" ${direction === -1 ? "up" : "down"}.`);
    } catch (err) {
      onStatus(`Error reordering notice: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setReorderingId(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const id =
        editing.id.trim() ||
        `notice-${editing.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .slice(0, 32)}-${Date.now().toString(36)}`;

      const { error } = await supabase.from("notices").upsert({
        id,
        ref_no: editing.refNo.trim(),
        date_label: editing.date.trim(),
        title: editing.title.trim(),
        section: editing.section,
        notice_group: editing.group,
        venue: editing.venue.trim(),
        summary: editing.summary.trim(),
        details: editing.details.trim() || editing.summary.trim(),
        action_label: editing.actionLabel.trim() || "View Details",
        action_href: editing.actionHref.trim() || "/events",
      });
      if (error) throw error;
      setEditing(null);
      await onReload();
      onStatus("Notice saved & published live.");
    } catch (err) {
      onStatus(`Error saving notice: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (n: ClubNoticeItem) => {
    if (!window.confirm(`Delete notice "${n.title}"?`)) return;
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("notices").delete().eq("id", n.id);
    if (error) {
      onStatus(`Error deleting notice: ${error.message}`);
      return;
    }
    await onReload();
    onStatus(`Deleted "${n.title}".`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-lexend)] text-xl font-bold text-[#232935]">
            Notice Board ({notices.length})
          </h2>
          <p className="text-xs text-[#4A5A6A]">
            Post official circulars, pin urgent announcements, or move older notices to archive.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_NOTICE })}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#17595D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#063F38] transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Post New Notice</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[#17595D]/40 bg-[#f7fbfa] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              {editing.id ? "Edit Notice" : "New Notice"}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-semibold text-[#232935]">Notice Title *</label>
              <input
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Placement Tab</label>
              <select
                value={editing.group}
                onChange={(e) => setEditing({ ...editing, group: e.target.value as NoticeGroup })}
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              >
                {GROUPS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Category</label>
              <select
                value={editing.section}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    section: e.target.value as Exclude<NoticeSection, "All">,
                  })
                }
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              >
                {SECTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Date *</label>
              <input
                required
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                placeholder="e.g. Dec 28, 2026"
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Reference No.</label>
              <input
                value={editing.refNo}
                onChange={(e) => setEditing({ ...editing, refNo: e.target.value })}
                placeholder="e.g. GSTUCC/CIR/2026-28"
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs font-mono text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Venue</label>
              <input
                value={editing.venue}
                onChange={(e) => setEditing({ ...editing, venue: e.target.value })}
                placeholder="e.g. Auditorium Hall / Online"
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#232935]">Button Text</label>
                <input
                  value={editing.actionLabel}
                  onChange={(e) => setEditing({ ...editing, actionLabel: e.target.value })}
                  className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#232935]">Button Link</label>
                <input
                  value={editing.actionHref}
                  onChange={(e) => setEditing({ ...editing, actionHref: e.target.value })}
                  className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#232935]">Short Summary *</label>
            <textarea
              required
              rows={2}
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#232935]">Expanded Details</label>
            <textarea
              rows={3}
              value={editing.details}
              onChange={(e) => setEditing({ ...editing, details: e.target.value })}
              className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] disabled:opacity-60 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Save Notice</span>
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-[#CDE0DD] bg-white px-4 py-2 text-xs font-semibold text-[#232935] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overflow-hidden rounded-2xl border border-[#CDE0DD] bg-white divide-y divide-[#E7F1EF]">
        {notices.map((n, idx) => (
          <div
            key={n.id}
            className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                <span className="rounded bg-[#E7F1EF] px-2 py-0.5 font-semibold uppercase text-[#17595D]">
                  {n.group}
                </span>
                <span className="text-[#4A5A6A]">{n.date}</span>
                {n.refNo && <span className="text-slate-400">· {n.refNo}</span>}
              </div>
              <p className="mt-1 font-[family-name:var(--font-lexend)] text-sm font-bold text-[#232935] truncate">
                {n.title}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={idx === 0 || reorderingId !== null}
                onClick={() => void handleMove(idx, -1)}
                title="Move Up"
                aria-label={`Move ${n.title} up`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#CDE0DD] bg-[#f8fbfa] text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === notices.length - 1 || reorderingId !== null}
                onClick={() => void handleMove(idx, 1)}
                title="Move Down"
                aria-label={`Move ${n.title} down`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#CDE0DD] bg-[#f8fbfa] text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setEditing(n)}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#17595D] hover:bg-[#E7F1EF] cursor-pointer"
              >
                <Edit2 className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(n)}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
