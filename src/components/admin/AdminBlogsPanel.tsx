"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, Edit2, Loader2, Plus, Save, Trash2, X } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { BlogPost } from "@/lib/cmsTypes";

const EMPTY_BLOG: BlogPost = {
  id: "",
  slug: "",
  title: "",
  excerpt: "",
  content: "",
  coverImage: "",
  authorName: "GSTU Career Club Editorial",
  authorRole: "Editorial Team",
  readTime: "4 min read",
  publishedAt: new Date().toISOString(),
  isPublished: true,
  sortOrder: 0,
};

export function AdminBlogsPanel({
  blogs,
  onReload,
  onStatus,
}: {
  blogs: BlogPost[];
  onReload: () => Promise<void>;
  onStatus: (msg: string) => void;
}) {
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [saving, setSaving] = useState(false);
  const [reorderingSlug, setReorderingSlug] = useState<string | null>(null);

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= blogs.length) return;
    const reordered = [...blogs];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);

    setReorderingSlug(moved.slug);
    try {
      const supabase = getSupabaseBrowserClient();
      await Promise.all(
        reordered.map((b, i) =>
          supabase.from("blogs").update({ sort_order: i + 1 }).eq("slug", b.slug)
        )
      );
      await onReload();
      onStatus(`Moved "${moved.title}" ${direction === -1 ? "up" : "down"}.`);
    } catch (err) {
      onStatus(`Error reordering blog: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setReorderingSlug(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const slug =
        editing.slug.trim() ||
        editing.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "")
          .slice(0, 72) ||
        `post-${Date.now().toString(36)}`;

      const payload = {
        slug,
        title: editing.title.trim(),
        excerpt: editing.excerpt.trim(),
        content: editing.content.trim(),
        cover_image: editing.coverImage.trim(),
        author_name: editing.authorName.trim() || "GSTU Career Club Editorial",
        author_role: editing.authorRole.trim(),
        read_time: editing.readTime.trim() || "4 min read",
        is_published: editing.isPublished,
        sort_order: Number(editing.sortOrder) || 0,
        published_at: editing.publishedAt || new Date().toISOString(),
      };

      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        editing.id
      );

      if (isUuid) {
        const { error } = await supabase.from("blogs").update(payload).eq("id", editing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("blogs").upsert(payload, { onConflict: "slug" });
        if (error) throw error;
      }

      setEditing(null);
      await onReload();
      onStatus("Blog post saved & published live.");
    } catch (err) {
      onStatus(`Error saving blog: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (post: BlogPost) => {
    if (!window.confirm(`Delete blog "${post.title}"?`)) return;
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("blogs").delete().eq("slug", post.slug);
    if (error) {
      onStatus(`Error deleting blog: ${error.message}`);
      return;
    }
    await onReload();
    onStatus(`Deleted "${post.title}".`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-lexend)] text-xl font-bold text-[#232935]">
            Club Blog Articles ({blogs.length})
          </h2>
          <p className="text-xs text-[#4A5A6A]">
            Publish articles appearing in the homepage Blog section (between Wings and Collaborations) and at /blog.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_BLOG })}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#17595D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#063F38] transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Write New Post</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[#17595D]/40 bg-[#f7fbfa] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              {editing.slug ? "Edit Blog Article" : "New Blog Article"}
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
              <label className="text-xs font-semibold text-[#232935]">Title *</label>
              <input
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                placeholder="Article headline"
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">
                URL Slug (auto-generated if empty)
              </label>
              <input
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="how-to-ace-campus-interviews"
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs font-mono text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Read Time</label>
              <input
                value={editing.readTime}
                onChange={(e) => setEditing({ ...editing, readTime: e.target.value })}
                placeholder="4 min read"
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Author Name</label>
              <input
                value={editing.authorName}
                onChange={(e) => setEditing({ ...editing, authorName: e.target.value })}
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Author Role / Wing</label>
              <input
                value={editing.authorRole}
                onChange={(e) => setEditing({ ...editing, authorRole: e.target.value })}
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
              />
            </div>
          </div>

          <ImageUploadField
            label="Cover Photo"
            value={editing.coverImage}
            onChange={(url) => setEditing({ ...editing, coverImage: url })}
            folder="blogs"
          />

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#232935]">Short Excerpt *</label>
            <textarea
              required
              rows={2}
              value={editing.excerpt}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              placeholder="1–2 sentence preview shown on the blog card..."
              className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#232935]">Full Article Content *</label>
            <textarea
              required
              rows={8}
              value={editing.content}
              onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              placeholder="Write full article paragraphs (separate paragraphs with a blank line)..."
              className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-[#232935] cursor-pointer">
            <input
              type="checkbox"
              checked={editing.isPublished}
              onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })}
              className="accent-[#17595D]"
            />
            <span>Published (visible on live website)</span>
          </label>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] disabled:opacity-60 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Save Article</span>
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

      <div className="space-y-3">
        {blogs.map((post, idx) => (
          <div
            key={post.slug}
            className="flex flex-col gap-3 rounded-2xl border border-[#CDE0DD] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3 min-w-0">
              {post.coverImage && (
                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.coverImage} alt={post.title} className="h-full w-full object-cover" />
                </div>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      post.isPublished
                        ? "bg-[#E7F1EF] text-[#17595D]"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {post.isPublished ? "Published" : "Draft"}
                  </span>
                  <span className="text-[11px] font-mono text-[#4A5A6A]">{post.authorName}</span>
                </div>
                <p className="mt-1 font-[family-name:var(--font-lexend)] text-sm font-bold text-[#232935] truncate">
                  {post.title}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={idx === 0 || reorderingSlug !== null}
                onClick={() => void handleMove(idx, -1)}
                title="Move Up"
                aria-label={`Move ${post.title} up`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#CDE0DD] bg-[#f8fbfa] text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === blogs.length - 1 || reorderingSlug !== null}
                onClick={() => void handleMove(idx, 1)}
                title="Move Down"
                aria-label={`Move ${post.title} down`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#CDE0DD] bg-[#f8fbfa] text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setEditing(post)}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#17595D] hover:bg-[#E7F1EF] cursor-pointer"
              >
                <Edit2 className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(post)}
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
