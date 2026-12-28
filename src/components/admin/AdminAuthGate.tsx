"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, KeyRound, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export function AdminAuthGate({
  onAuthenticated,
}: {
  onAuthenticated: (email: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = getSupabaseBrowserClient();
    const cleanEmail = email.trim().toLowerCase();

    try {
      const { data, error: signInErr } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (signInErr) throw signInErr;

      const { data: isAdmin } = await supabase.rpc("is_gstucc_admin");
      if (!isAdmin) {
        await supabase.auth.signOut();
        setError("Access denied: this account does not have GSTU Career Club admin permissions.");
        return;
      }
      onAuthenticated(data.user?.email || cleanEmail);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center bg-gradient-to-br from-[#E7F1EF] via-white to-[#E7F1EF] px-4 py-16">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#CDE0DD] bg-white shadow-xl">
        <div className="bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#5EEAD4]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>GSTUCC Admin Login</span>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs text-slate-200 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Site</span>
            </Link>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white p-1">
              <Image
                src="/images/brand/gstucc_logo_intro.webp"
                alt="GSTUCC"
                fill
                sizes="44px"
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="font-[family-name:var(--font-lexend)] text-xl font-bold">
                Club Control Panel
              </h1>
              <p className="text-xs text-[#E7F1EF]/85">
                Sign in to manage website content, events, blogs &amp; members
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-email" className="block text-xs font-semibold text-[#232935]">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                className="w-full min-h-[44px] rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] pl-10 pr-3.5 text-sm text-[#232935] focus:border-[#17595D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="block text-xs font-semibold text-[#232935]">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[44px] rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] pl-10 pr-3.5 text-sm text-[#232935] focus:border-[#17595D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <KeyRound className="h-4 w-4" />
            )}
            <span>Enter Admin Panel</span>
          </button>

          <div className="pt-1 flex items-center justify-end text-xs text-[#4A5A6A]">
            <span className="font-mono text-[10px]">Authorized Access Only</span>
          </div>
        </form>
      </div>
    </div>
  );
}
