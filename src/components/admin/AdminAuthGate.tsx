"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, KeyRound, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export function AdminAuthGate({
  onAuthenticated,
}: {
  onAuthenticated: (email: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
      if (signInErr) {
        throw new Error("Invalid email or password. Please check your credentials and try again.");
      }

      const { data: isAdmin } = await supabase.rpc("is_gstucc_admin");
      if (!isAdmin) {
        await supabase.auth.signOut();
        setError("Access denied: this account does not have GSTU Career Club admin permissions.");
        return;
      }

      onAuthenticated(data.user?.email || cleanEmail);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center bg-gradient-to-br from-[#E7F1EF] via-white to-[#E7F1EF] px-4 py-14 sm:py-16">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#CDE0DD] bg-white shadow-xl">
        <div className="bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#5EEAD4]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>GSTUCC Admin CMS</span>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs text-slate-200 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Site</span>
            </Link>
          </div>
          <div className="mt-5 flex items-center gap-3.5">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white p-1.5 shadow-sm">
              <Image
                src="/images/brand/gstucc_logo_square.webp"
                alt="GSTU Career Club"
                fill
                sizes="48px"
                className="object-contain p-1"
              />
            </div>
            <div className="min-w-0">
              <h1 className="font-[family-name:var(--font-lexend)] text-xl font-bold leading-tight">
                Admin Login
              </h1>
              <p className="mt-0.5 text-xs text-[#E7F1EF]/85">
                Sign in to manage GSTU Career Club website content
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
                className="w-full min-h-[44px] rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] pl-10 pr-3.5 text-sm text-[#232935] placeholder:text-slate-400 focus:border-[#17595D] focus:bg-white focus:outline-none"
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
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full min-h-[44px] rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] pl-10 pr-11 text-sm text-[#232935] placeholder:text-slate-400 focus:border-[#17595D] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-[#E7F1EF] hover:text-[#17595D] transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
            >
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
            <span>{loading ? "Signing in..." : "Sign In"}</span>
          </button>

          <p className="pt-1 text-center font-mono text-[10px] text-[#4A5A6A]">
            GSTU Career Club · Authorized Admin Access Only
          </p>
        </form>
      </div>
    </div>
  );
}
