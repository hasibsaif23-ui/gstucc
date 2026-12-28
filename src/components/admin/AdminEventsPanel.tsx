"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, Edit2, Loader2, Plus, Save, Trash2, X } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { CmsEventRecord } from "@/lib/cmsTypes";
import type { EventCategory } from "@/data/events";

const EVENT_CATS: Exclude<EventCategory, "All">[] = [
  "Competitions",
  "Workshops & Skills",
  "Career & Corporate",
  "Higher Studies",
  "Wellbeing & Campus",
];

const EMPTY_EVENT: CmsEventRecord = {
  id: "",
  title: "",
  date: "",
  eventDate: "",
  venue: "",
  category: "Workshops & Skills",
  speakerOrPartner: "",
  image: "",
  summary: "",
  source: "Admin CMS",
  isFeatured: true,
  isHeroHighlight: false,
  isGallery: true,
  sortOrder: 0,
};

export function AdminEventsPanel({
  events,
  onReload,
  onStatus,
}: {
  events: CmsEventRecord[];
  onReload: () => Promise<void>;
  onStatus: (msg: string) => void;
}) {
  const [editing, setEditing] = useState<CmsEventRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [reorderingId, setReorderingId] = useState<string | null>(null);

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= events.length) return;
    const reordered = [...events];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);

    setReorderingId(moved.id);
    try {
      const supabase = getSupabaseBrowserClient();
      await Promise.all(
        reordered.map((ev, i) =>
          supabase.from("events").update({ sort_order: i + 1 }).eq("id", ev.id)
        )
      );
      await onReload();
      onStatus(`Moved "${moved.title}" ${direction === -1 ? "up" : "down"}.`);
    } catch (err) {
      onStatus(`Error reordering event: ${err instanceof Error ? err.message : "Failed"}`);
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
        `evt-${editing.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .slice(0, 36)}-${Date.now().toString(36)}`;

      const { error } = await supabase.from("events").upsert({
        id,
        title: editing.title.trim(),
        date_label: editing.date.trim(),
        event_date: editing.eventDate?.trim() || null,
        venue: editing.venue.trim(),
        category: editing.category,
        speaker_or_partner: editing.speakerOrPartner.trim(),
        image_url: editing.image.trim() || "/images/events/club_banner_group.webp",
        summary: editing.summary.trim(),
        source: editing.source || "Admin CMS",
        is_featured: editing.isFeatured,
        is_hero_highlight: editing.isHeroHighlight,
        is_gallery: editing.isGallery,
        sort_order: Number(editing.sortOrder) || 0,
      });

      if (error) throw error;
      setEditing(null);
      await onReload();
      onStatus("Event saved & published live.");
    } catch (err) {
      onStatus(`Error saving event: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete event "${title}"?`)) return;
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("events").delete().eq("id", id);
    if (error) {
      onStatus(`Error deleting event: ${error.message}`);
      return;
    }
    await onReload();
    onStatus(`Deleted "${title}".`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-lexend)] text-xl font-bold text-[#232935]">
            Events &amp; Photo Highlights ({events.length})
          </h2>
          <p className="text-xs text-[#4A5A6A]">
            Upload new events, edit photos/descriptions, control Hero marquee highlights, and reorder Recent Events (lowest Sort Order appears first).
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              ...EMPTY_EVENT,
              sortOrder: Math.min(0, ...events.map((ev) => ev.sortOrder)) - 1,
            })
          }
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#17595D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#063F38] transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Event</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[#17595D]/40 bg-[#f7fbfa] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              {editing.id ? "Edit Event" : "Upload New Event"}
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
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Event Name *</label>
              <input
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                placeholder="e.g. Annual Campus Job Fair 2026"
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Display Date *</label>
              <input
                required
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                placeholder="e.g. December 18, 2026"
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Category</label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as Exclude<EventCategory, "All">,
                  })
                }
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              >
                {EVENT_CATS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Venue / Location</label>
              <input
                value={editing.venue}
                onChange={(e) => setEditing({ ...editing, venue: e.target.value })}
                placeholder="e.g. Auditorium Hall, GSTU"
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Speaker / Partner</label>
              <input
                value={editing.speakerOrPartner}
                onChange={(e) => setEditing({ ...editing, speakerOrPartner: e.target.value })}
                placeholder="Guest speaker or collaborating organization"
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">
                Sort Priority (smaller = newer / top of Recent)
              </label>
              <input
                type="number"
                value={editing.sortOrder}
                onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })}
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>
          </div>

          <ImageUploadField
            label="Event Group Photo *"
            value={editing.image}
            onChange={(url) => setEditing({ ...editing, image: url })}
            folder="events"
          />

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#232935]">
              Event Description (shown in click popup) *
            </label>
            <textarea
              required
              rows={3}
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              placeholder="Write a clear, natural 2–3 sentence summary of the event..."
              className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-[#232935]">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.isFeatured}
                onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })}
                className="accent-[#17595D]"
              />
              <span>Show in Previous Events</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.isHeroHighlight}
                onChange={(e) => setEditing({ ...editing, isHeroHighlight: e.target.checked })}
                className="accent-[#17595D]"
              />
              <span>Show in Hero Banner Marquee</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.isGallery}
                onChange={(e) => setEditing({ ...editing, isGallery: e.target.checked })}
                className="accent-[#17595D]"
              />
              <span>Show in Moments Reel &amp; Gallery</span>
            </label>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] disabled:opacity-60 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Save Event</span>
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

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((ev, idx) => (
          <div
            key={ev.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#CDE0DD] bg-white shadow-2xs"
          >
            <div className="flex gap-3 p-3.5">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ev.image} alt={ev.title} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] text-[#17595D]">
                  #{idx + 1} · {ev.date}
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-lexend)] text-xs font-bold text-[#232935] line-clamp-2">
                  {ev.title}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1 text-[10px] font-mono">
                  {ev.isHeroHighlight && (
                    <span className="rounded bg-[#E7F1EF] px-1.5 py-0.5 text-[#17595D]">Hero</span>
                  )}
                  {ev.isGallery && (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">Reel</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-1.5 border-t border-[#E7F1EF] bg-[#f8fbfa] px-3 py-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0 || reorderingId !== null}
                  onClick={() => void handleMove(idx, -1)}
                  title="Move Up"
                  aria-label={`Move ${ev.title} up`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#CDE0DD] bg-white text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === events.length - 1 || reorderingId !== null}
                  onClick={() => void handleMove(idx, 1)}
                  title="Move Down"
                  aria-label={`Move ${ev.title} down`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#CDE0DD] bg-white text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setEditing(ev)}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#17595D] hover:bg-[#E7F1EF] cursor-pointer"
                >
                  <Edit2 className="h-3 w-3" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(ev.id, ev.title)}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
