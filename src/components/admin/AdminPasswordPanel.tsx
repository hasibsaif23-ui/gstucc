"use client";

import React, { useState } from "react";
import { CheckCircle2, Eye, EyeOff, KeyRound, Loader2, Lock, ShieldCheck } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export function AdminPasswordPanel({
  adminEmail,
  onStatus,
}: {
  adminEmail: string;
  onStatus: (msg: string) => void;
}) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }
    if (newPassword === currentPassword) {
      setError("New password must be different from your current password.");
      return;
    }

    setSaving(true);
    try {
      const supabase = getSupabaseBrowserClient();

      // 1. Verify current password first
      const { error: verifyErr } = await supabase.auth.signInWithPassword({
        email: adminEmail,
        password: currentPassword,
      });
      if (verifyErr) {
        setError("Current password is incorrect. Please check and try again.");
        return;
      }

      // 2. Update to new password
      const { error: updateErr } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (updateErr) throw updateErr;

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setSuccess("Admin password updated successfully! Use your new password on future sign-ins.");
      onStatus("Admin password updated successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-lexend)] text-xl font-bold text-[#232935]">
          Change Admin Password
        </h2>
        <p className="text-xs text-[#4A5A6A]">
          Update the login password for <strong className="text-[#232935]">{adminEmail}</strong>. Enter your current password first to confirm ownership.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-lg rounded-2xl border border-[#CDE0DD] bg-white p-6 space-y-4 shadow-2xs"
      >
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E7F1EF] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#17595D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Account Security</span>
          </div>
          <button
            type="button"
            onClick={() => setShowPasswords((p) => !p)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#17595D] hover:underline cursor-pointer"
          >
            {showPasswords ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showPasswords ? "Hide" : "Show"}</span>
          </button>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cur-pass" className="block text-xs font-semibold text-[#232935]">
            Current Password *
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
            <input
              id="cur-pass"
              type={showPasswords ? "text" : "password"}
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="w-full min-h-[42px] rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] pl-10 pr-3.5 text-sm text-[#232935] focus:border-[#17595D] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="new-pass" className="block text-xs font-semibold text-[#232935]">
            New Password (min 8 characters) *
          </label>
          <div className="relative">
            <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
            <input
              id="new-pass"
              type={showPasswords ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new strong password"
              className="w-full min-h-[42px] rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] pl-10 pr-3.5 text-sm text-[#232935] focus:border-[#17595D] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="confirm-pass" className="block text-xs font-semibold text-[#232935]">
            Confirm New Password *
          </label>
          <div className="relative">
            <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
            <input
              id="confirm-pass"
              type={showPasswords ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full min-h-[42px] rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] pl-10 pr-3.5 text-sm text-[#232935] focus:border-[#17595D] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div className="flex items-start gap-2 rounded-xl border border-teal-200 bg-[#E7F1EF] px-3.5 py-2.5 text-xs text-[#063F38]">
            <CheckCircle2 className="h-4 w-4 text-[#17595D] shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
          <span>Update Admin Password</span>
        </button>
      </form>
    </div>
  );
}
