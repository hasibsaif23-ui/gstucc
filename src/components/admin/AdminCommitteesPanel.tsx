"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Edit2,
  FileSpreadsheet,
  FileText,
  Loader2,
  Plus,
  Save,
  Search,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { CommitteeRecord, DirectoryMember } from "@/lib/cmsTypes";

const EMPTY_COMMITTEE: CommitteeRecord = {
  id: "",
  title: "",
  term: "",
  announcedDate: "",
  isCurrent: false,
  padImageUrl: "",
  description: "",
  sortOrder: 0,
};

const EMPTY_MEMBER: DirectoryMember = {
  id: "",
  clubId: "",
  name: "",
  position: "Executive Member",
  committeeId: null,
  committeeTerm: "",
  tier: "executive-members",
  department: "",
  faculty: "",
  session: "",
  photoUrl: "",
  note: "",
  memberType: "previous_committee",
  sortOrder: 0,
};

export function AdminCommitteesPanel({
  committees,
  members,
  onReload,
  onStatus,
}: {
  committees: CommitteeRecord[];
  members: DirectoryMember[];
  onReload: () => Promise<void>;
  onStatus: (msg: string) => void;
}) {
  const [subTab, setSubTab] = useState<"committees" | "members" | "bulk">("committees");
  const [editingCommittee, setEditingCommittee] = useState<CommitteeRecord | null>(null);
  const [editingMember, setEditingMember] = useState<DirectoryMember | null>(null);
  const [memberFilter, setMemberFilter] = useState("");
  const [memberCommitteeFilter, setMemberCommitteeFilter] = useState("all");
  const [saving, setSaving] = useState(false);

  // Bulk & PDF upload state
  const [bulkCommitteeId, setBulkCommitteeId] = useState<string>(committees[0]?.id || "");
  const [bulkMemberType, setBulkMemberType] =
    useState<DirectoryMember["memberType"]>("previous_committee");
  const [bulkText, setBulkText] = useState("");
  const [pdfExtracting, setPdfExtracting] = useState(false);
  const [pdfMessage, setPdfMessage] = useState<string | null>(null);
  const [reorderingId, setReorderingId] = useState<string | null>(null);

  const handleMoveCommittee = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= committees.length) return;
    const reordered = [...committees];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);

    setReorderingId(moved.id);
    try {
      const supabase = getSupabaseBrowserClient();
      await Promise.all(
        reordered.map((c, i) =>
          supabase.from("committees").update({ sort_order: i + 1 }).eq("id", c.id)
        )
      );
      await onReload();
      onStatus(`Moved "${moved.title}" ${direction === -1 ? "up" : "down"}.`);
    } catch (err) {
      onStatus(`Error reordering committee: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setReorderingId(null);
    }
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPdfExtracting(true);
    setPdfMessage(null);
    try {
      const supabase = getSupabaseBrowserClient();
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) throw new Error("Please sign in again.");

      const fd = new FormData();
      fd.append("file", file);

      const res = await fetch("/api/admin/parse-committee-pdf", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const json = (await res.json()) as {
        count?: number;
        formattedText?: string;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(json.error || "Could not extract names from PDF.");
      }
      if (!json.formattedText) {
        setPdfMessage("No structured committee rows were detected in this PDF. You can paste names manually below.");
        return;
      }
      setBulkText((prev) => (prev.trim() ? `${prev.trim()}\n${json.formattedText}` : json.formattedText || ""));
      setPdfMessage(`Extracted ${json.count ?? 0} member rows from "${file.name}". Review below and click "Import All Rows Now".`);
      onStatus(`Extracted ${json.count ?? 0} names from PDF.`);
    } catch (err) {
      setPdfMessage(err instanceof Error ? err.message : "PDF extraction failed.");
    } finally {
      setPdfExtracting(false);
      e.target.value = "";
    }
  };

  const filteredMembers = useMemo(() => {
    const q = memberFilter.trim().toLowerCase();
    return members.filter((m) => {
      const commOk =
        memberCommitteeFilter === "all" ||
        m.committeeId === memberCommitteeFilter ||
        m.memberType === memberCommitteeFilter;
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.position.toLowerCase().includes(q) ||
        m.clubId.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.committeeTerm.toLowerCase().includes(q);
      return commOk && qOk;
    });
  }, [members, memberFilter, memberCommitteeFilter]);

  const handleSaveCommittee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCommittee) return;
    setSaving(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const id =
        editingCommittee.id.trim() ||
        `ec-${editingCommittee.term
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`;

      const { error } = await supabase.from("committees").upsert({
        id,
        title: editingCommittee.title.trim(),
        term: editingCommittee.term.trim(),
        announced_date: editingCommittee.announcedDate.trim(),
        is_current: editingCommittee.isCurrent,
        pad_image_url: editingCommittee.padImageUrl.trim(),
        description: editingCommittee.description.trim(),
        sort_order: Number(editingCommittee.sortOrder) || 0,
      });
      if (error) throw error;
      setEditingCommittee(null);
      await onReload();
      onStatus("Committee saved live.");
    } catch (err) {
      onStatus(`Error saving committee: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCommittee = async (c: CommitteeRecord) => {
    if (!window.confirm(`Delete committee "${c.title}"? Members will remain searchable.`)) return;
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("committees").delete().eq("id", c.id);
    if (error) {
      onStatus(`Error deleting committee: ${error.message}`);
      return;
    }
    await onReload();
    onStatus(`Deleted "${c.title}".`);
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;
    setSaving(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const matchedCommittee = committees.find((c) => c.id === editingMember.committeeId);
      const payload = {
        club_id: editingMember.clubId.trim(),
        name: editingMember.name.trim(),
        position: editingMember.position.trim() || "Member",
        committee_id: editingMember.committeeId || null,
        committee_term: editingMember.committeeTerm.trim() || matchedCommittee?.term || "",
        tier: editingMember.tier,
        department: editingMember.department.trim(),
        faculty: editingMember.faculty.trim(),
        session: editingMember.session.trim(),
        photo_url: editingMember.photoUrl.trim(),
        note: editingMember.note.trim(),
        member_type: editingMember.memberType,
        sort_order: Number(editingMember.sortOrder) || 0,
      };

      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        editingMember.id
      );

      if (isUuid) {
        const { error } = await supabase.from("members").update(payload).eq("id", editingMember.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("members").insert(payload);
        if (error) throw error;
      }

      setEditingMember(null);
      await onReload();
      onStatus("Member saved to directory & Find Membership.");
    } catch (err) {
      onStatus(`Error saving member: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMember = async (m: DirectoryMember) => {
    if (!window.confirm(`Remove "${m.name}" from directory?`)) return;
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("members").delete().eq("id", m.id);
    if (error) {
      onStatus(`Error removing member: ${error.message}`);
      return;
    }
    await onReload();
    onStatus(`Removed "${m.name}".`);
  };

  const handleBulkUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    setSaving(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const matchedCommittee = committees.find((c) => c.id === bulkCommitteeId);
      const rows = lines.map((line, idx) => {
        // Supports pipe `|` or comma `,` separated: Name | Position | Department | Session | Club ID | Faculty
        const sep = line.includes("|") ? "|" : ",";
        const parts = line.split(sep).map((p) => p.trim());
        return {
          name: parts[0] || "Unnamed Member",
          position: parts[1] || (bulkMemberType === "general_member" ? "General Member" : "Executive Member"),
          department: parts[2] || "",
          session: parts[3] || "",
          club_id: parts[4] || "",
          faculty: parts[5] || "",
          committee_id: bulkCommitteeId || null,
          committee_term: matchedCommittee?.term || "",
          member_type: bulkMemberType,
          tier: "executive-members",
          sort_order: idx + 1,
        };
      });

      const { error } = await supabase.from("members").insert(rows);
      if (error) throw error;
      setBulkText("");
      await onReload();
      onStatus(`Successfully uploaded ${rows.length} members to directory & Find Membership.`);
      setSubTab("members");
    } catch (err) {
      onStatus(`Bulk upload failed: ${err instanceof Error ? err.message : "Error"}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-lexend)] text-xl font-bold text-[#232935]">
            Committees &amp; Find Membership Directory
          </h2>
          <p className="text-xs text-[#4A5A6A]">
            Manage Current &amp; Previous Committees (with official letterhead pad photos) and upload single or bulk member rosters searchable via Find Membership.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#f3f7f6] p-1 border border-[#E7F1EF]">
          {[
            { id: "committees", label: `Committees (${committees.length})` },
            { id: "members", label: `All Members (${members.length})` },
            { id: "bulk", label: "PDF / Bulk Import" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as typeof subTab)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                subTab === t.id
                  ? "bg-white text-[#232935] shadow-xs"
                  : "text-[#4A5A6A] hover:text-[#17595D]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* SUBTAB 1: COMMITTEES */}
      {subTab === "committees" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setEditingCommittee({ ...EMPTY_COMMITTEE })}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#17595D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#063F38] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Committee Term</span>
            </button>
          </div>

          {editingCommittee && (
            <form
              onSubmit={handleSaveCommittee}
              className="rounded-2xl border border-[#17595D]/40 bg-[#f7fbfa] p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
                  {editingCommittee.id ? "Edit Committee Term" : "Add Committee Term"}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingCommittee(null)}
                  className="rounded-lg p-1 text-slate-500 hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Committee Title *</label>
                  <input
                    required
                    value={editingCommittee.title}
                    onChange={(e) =>
                      setEditingCommittee({ ...editingCommittee, title: e.target.value })
                    }
                    placeholder="e.g. Executive Committee 2024–25"
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Term / Year *</label>
                  <input
                    required
                    value={editingCommittee.term}
                    onChange={(e) =>
                      setEditingCommittee({ ...editingCommittee, term: e.target.value })
                    }
                    placeholder="e.g. 2024–25"
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Published / Announced Date</label>
                  <input
                    value={editingCommittee.announcedDate}
                    onChange={(e) =>
                      setEditingCommittee({ ...editingCommittee, announcedDate: e.target.value })
                    }
                    placeholder="e.g. November 2024"
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Sort Order</label>
                  <input
                    type="number"
                    value={editingCommittee.sortOrder}
                    onChange={(e) =>
                      setEditingCommittee({
                        ...editingCommittee,
                        sortOrder: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935]"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Official Club Pad / Letterhead Image (Optional)"
                value={editingCommittee.padImageUrl}
                onChange={(url) =>
                  setEditingCommittee({ ...editingCommittee, padImageUrl: url })
                }
                folder="committee-pads"
                helperText="Upload the official club letterhead announcement image for this committee term."
              />

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#232935]">Short Description</label>
                <textarea
                  rows={2}
                  value={editingCommittee.description}
                  onChange={(e) =>
                    setEditingCommittee({ ...editingCommittee, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935]"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-[#232935] cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingCommittee.isCurrent}
                  onChange={(e) =>
                    setEditingCommittee({ ...editingCommittee, isCurrent: e.target.checked })
                  }
                  className="accent-[#17595D]"
                />
                <span>Mark as Active Current Executive Committee</span>
              </label>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] cursor-pointer"
                >
                  {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                  <span>Save Committee</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditingCommittee(null)}
                  className="rounded-xl border border-[#CDE0DD] bg-white px-4 py-2 text-xs font-semibold text-[#232935] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            {committees.map((c, idx) => {
              const count = members.filter((m) => m.committeeId === c.id).length;
              return (
                <div
                  key={c.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#CDE0DD] bg-white p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#17595D]">
                        {c.term} {c.announcedDate ? `· ${c.announcedDate}` : ""}
                      </span>
                      {c.isCurrent && (
                        <span className="rounded-full bg-[#063F38] px-2 py-0.5 font-mono text-[10px] text-[#5EEAD4]">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-lexend)] text-sm font-bold text-[#232935]">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5A6A]">
                      {count} member{count === 1 ? "" : "s"} listed
                      {c.padImageUrl ? " · Official Pad Attached" : ""}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-[#E7F1EF] pt-2.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0 || reorderingId !== null}
                        onClick={() => void handleMoveCommittee(idx, -1)}
                        title="Move Up"
                        aria-label={`Move ${c.title} up`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#CDE0DD] bg-[#f8fbfa] text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === committees.length - 1 || reorderingId !== null}
                        onClick={() => void handleMoveCommittee(idx, 1)}
                        title="Move Down"
                        aria-label={`Move ${c.title} down`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#CDE0DD] bg-[#f8fbfa] text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setEditingCommittee(c)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#17595D] hover:bg-[#E7F1EF] cursor-pointer"
                      >
                        <Edit2 className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteCommittee(c)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUBTAB 2: INDIVIDUAL MEMBERS */}
      {subTab === "members" && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 flex-wrap gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#17595D]" />
                <input
                  value={memberFilter}
                  onChange={(e) => setMemberFilter(e.target.value)}
                  placeholder="Search member by name, ID, role, dept..."
                  className="w-full rounded-xl border border-[#CDE0DD] bg-white py-2 pl-9 pr-3 text-xs text-[#232935]"
                />
              </div>
              <select
                value={memberCommitteeFilter}
                onChange={(e) => setMemberCommitteeFilter(e.target.value)}
                className="rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935]"
              >
                <option value="all">All Committees &amp; Types</option>
                {committees.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
                <option value="general_member">General Members</option>
                <option value="advisor">Advisors</option>
                <option value="founder">Founders</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() => setEditingMember({ ...EMPTY_MEMBER })}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#17595D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#063F38] cursor-pointer shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span>Add Member</span>
            </button>
          </div>

          {editingMember && (
            <form
              onSubmit={handleSaveMember}
              className="rounded-2xl border border-[#17595D]/40 bg-[#f7fbfa] p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
                  {editingMember.id ? "Edit Member" : "Add Member"}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="rounded-lg p-1 text-slate-500 hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Full Name *</label>
                  <input
                    required
                    value={editingMember.name}
                    onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Designation / Position *</label>
                  <input
                    required
                    value={editingMember.position}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, position: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Club ID</label>
                  <input
                    value={editingMember.clubId}
                    onChange={(e) => setEditingMember({ ...editingMember, clubId: e.target.value })}
                    placeholder="e.g. GSTUCC-2025-001"
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Member Type</label>
                  <select
                    value={editingMember.memberType}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        memberType: e.target.value as DirectoryMember["memberType"],
                      })
                    }
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
                  >
                    <option value="current_committee">Current Committee</option>
                    <option value="previous_committee">Previous Committee</option>
                    <option value="general_member">General Member</option>
                    <option value="advisor">Advisor</option>
                    <option value="founder">Founder</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Committee</label>
                  <select
                    value={editingMember.committeeId || ""}
                    onChange={(e) => {
                      const nextId = e.target.value || null;
                      const matched = committees.find((c) => c.id === nextId);
                      setEditingMember({
                        ...editingMember,
                        committeeId: nextId,
                        committeeTerm: matched?.term || "",
                      });
                    }}
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
                  >
                    <option value="">None / General Directory</option>
                    {committees.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Hierarchy Tier</label>
                  <select
                    value={editingMember.tier}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        tier: e.target.value as DirectoryMember["tier"],
                      })
                    }
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
                  >
                    <option value="executive-board">Executive Board</option>
                    <option value="secretariat">Secretariat</option>
                    <option value="directors">Wing Directors</option>
                    <option value="executive-members">Executive Members</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Department</label>
                  <input
                    value={editingMember.department}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, department: e.target.value })
                    }
                    placeholder="e.g. MKT, CSE, AIS, IR"
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Faculty</label>
                  <input
                    value={editingMember.faculty}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, faculty: e.target.value })
                    }
                    placeholder="e.g. Business Studies"
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#232935]">Session / Batch</label>
                  <input
                    value={editingMember.session}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, session: e.target.value })
                    }
                    placeholder="e.g. 2021-22"
                    className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Member Photo / Card (Optional — not needed for previous committees)"
                value={editingMember.photoUrl}
                onChange={(url) => setEditingMember({ ...editingMember, photoUrl: url })}
                folder="members"
              />

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] cursor-pointer"
                >
                  {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                  <span>Save Member</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="rounded-xl border border-[#CDE0DD] bg-white px-4 py-2 text-xs font-semibold text-[#232935] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="overflow-hidden rounded-2xl border border-[#CDE0DD] bg-white divide-y divide-[#E7F1EF] max-h-[520px] overflow-y-auto">
            {filteredMembers.slice(0, 120).map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-3 px-4 py-3 text-xs hover:bg-[#f8fbfa]"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-[#232935] truncate">
                    {m.name}{" "}
                    <span className="font-normal text-[#17595D]">— {m.position}</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#4A5A6A] truncate">
                    {[m.clubId, m.committeeTerm, m.department, m.session, m.faculty]
                      .filter(Boolean)
                      .join(" · ") || m.memberType}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingMember(m)}
                    className="rounded-lg p-1.5 text-[#17595D] hover:bg-[#E7F1EF] cursor-pointer"
                    aria-label={`Edit ${m.name}`}
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteMember(m)}
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                    aria-label={`Delete ${m.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
            {filteredMembers.length === 0 && (
              <div className="p-8 text-center text-xs text-[#4A5A6A]">
                <Users className="mx-auto h-6 w-6 text-slate-300 mb-2" />
                No members match your filter.
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 3: PDF EXTRACTOR + BULK ROSTER UPLOAD */}
      {subTab === "bulk" && (
        <form
          onSubmit={handleBulkUpload}
          className="rounded-2xl border border-[#CDE0DD] bg-white p-5 space-y-5"
        >
          {/* PDF Auto-Extractor Card */}
          <div className="rounded-2xl border border-[#17595D]/35 bg-[#E7F1EF]/55 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <div className="rounded-xl bg-[#17595D] p-2 text-white shrink-0">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-lexend)] text-sm font-bold text-[#232935]">
                    Upload Committee List PDF (Auto-Extract Names &amp; Designations)
                  </h3>
                  <p className="text-xs text-[#4A5A6A]">
                    Upload any text-based committee PDF — we automatically extract every Name, Designation, Department &amp; Session into the editable box below.
                  </p>
                </div>
              </div>

              <label className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#063F38] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17595D] transition-colors cursor-pointer shrink-0">
                {pdfExtracting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                <span>{pdfExtracting ? "Extracting PDF..." : "Upload Committee PDF"}</span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  disabled={pdfExtracting}
                  onChange={(e) => void handlePdfUpload(e)}
                  className="hidden"
                />
              </label>
            </div>

            {pdfMessage && (
              <p className="rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs font-medium text-[#063F38]">
                {pdfMessage}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 text-[#17595D]">
            <FileSpreadsheet className="h-5 w-5" />
            <h3 className="font-[family-name:var(--font-lexend)] text-base font-bold text-[#232935]">
              Review Extracted List or Paste Manually
            </h3>
          </div>
          <p className="text-xs text-[#4A5A6A]">
            One member per line using <code className="rounded bg-[#E7F1EF] px-1.5 py-0.5">|</code> or commas:
            <br />
            <code className="font-mono text-[11px] text-[#17595D]">
              Name | Position | Department | Session | Club ID | Faculty
            </code>
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Assign to Committee</label>
              <select
                value={bulkCommitteeId}
                onChange={(e) => setBulkCommitteeId(e.target.value)}
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
              >
                <option value="">General Directory (No Committee)</option>
                {committees.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.term})
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#232935]">Directory Category</label>
              <select
                value={bulkMemberType}
                onChange={(e) =>
                  setBulkMemberType(e.target.value as DirectoryMember["memberType"])
                }
                className="w-full rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs"
              >
                <option value="previous_committee">Previous Committee</option>
                <option value="current_committee">Current Committee</option>
                <option value="general_member">General Member</option>
              </select>
            </div>
          </div>

          <textarea
            rows={8}
            required
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder={`Example:\nMd. Rakib Sarker | President | MKT | 2018-19 | GSTUCC-2021-01 | Business Studies\nOmor Faruque Opu | General Secretary | AIS | 2018-19 | GSTUCC-2021-02 | Business Studies`}
            className="w-full rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] p-3 font-mono text-xs text-[#232935] focus:border-[#17595D] focus:bg-white focus:outline-none"
          />

          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#063F38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#17595D] disabled:opacity-60 cursor-pointer"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            <span>Import All Rows Now</span>
          </button>
        </form>
      )}
    </div>
  );
}
