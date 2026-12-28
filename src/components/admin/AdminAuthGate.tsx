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
  const [mode, setMode] = useState<"signin" | "activate" | "reset">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    const supabase = getSupabaseBrowserClient();
    const cleanEmail = email.trim().toLowerCase();

    try {
      if (mode === "reset") {
        const { error: resetErr } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
          redirectTo: `${window.location.origin}/admin`,
        });
        if (resetErr) throw resetErr;
        setInfo("Password reset link sent to your email. Open it to set a new password.");
        return;
      }

      if (mode === "activate") {
        if (password.length < 8) {
          setError("Please choose a strong password with at least 8 characters.");
          return;
        }
        const { data, error: signUpErr } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
        });
        if (signUpErr) throw signUpErr;

        if (data.session) {
          const { data: isAdmin } = await supabase.rpc("is_gstucc_admin");
          if (!isAdmin) {
            await supabase.auth.signOut();
            setError(
              "This email is not on the authorized GSTU Career Club admin list. Ask the club owner to add it in Admin Settings."
            );
            return;
          }
          onAuthenticated(cleanEmail);
          return;
        }
        setInfo(
          "Account created! Check your inbox for the verification email (if required), then sign in."
        );
        setMode("signin");
        return;
      }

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
      setError(err instanceof Error ? err.message : "Authentication failed.");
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
              <span>GSTUCC Admin CMS</span>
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
                Full-site content, media, events, blogs &amp; member manager
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#f3f7f6] p-1 border border-[#E7F1EF]">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError(null);
                setInfo(null);
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                mode === "signin"
                  ? "bg-white text-[#232935] shadow-xs"
                  : "text-[#4A5A6A] hover:text-[#17595D]"
              }`}
            >
              Admin Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("activate");
                setError(null);
                setInfo(null);
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                mode === "activate"
                  ? "bg-white text-[#232935] shadow-xs"
                  : "text-[#4A5A6A] hover:text-[#17595D]"
              }`}
            >
              First-Time Setup
            </button>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-email" className="block text-xs font-semibold text-[#232935]">
              Authorized Admin Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hasibsaif23@gmail.com"
                className="w-full min-h-[42px] rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] pl-10 pr-3.5 text-sm text-[#232935] focus:border-[#17595D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {mode !== "reset" && (
            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="block text-xs font-semibold text-[#232935]">
                {mode === "activate" ? "Create Strong Password (min 8 chars)" : "Password"}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-h-[42px] rounded-xl border border-[#CDE0DD] bg-[#f8fbfa] pl-10 pr-3.5 text-sm text-[#232935] focus:border-[#17595D] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}
          {info && (
            <div className="rounded-xl border border-teal-200 bg-[#E7F1EF] px-3.5 py-2.5 text-xs text-[#063F38]">
              {info}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <KeyRound className="h-4 w-4" />
            )}
            <span>
              {mode === "signin"
                ? "Sign In to Control Panel"
                : mode === "activate"
                  ? "Activate Admin Account"
                  : "Send Reset Link"}
            </span>
          </button>

          <div className="pt-1 flex items-center justify-between text-xs text-[#4A5A6A]">
            <button
              type="button"
              onClick={() => {
                setMode(mode === "reset" ? "signin" : "reset");
                setError(null);
                setInfo(null);
              }}
              className="text-[#17595D] hover:underline cursor-pointer"
            >
              {mode === "reset" ? "Back to Sign In" : "Forgot password?"}
            </button>
            <span className="font-mono text-[10px]">RLS Protected</span>
          </div>
        </form>
      </div>
    </div>
  );
}
