"use client";

import React, { useRef, useState } from "react";
import { Loader2, Upload, X } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export function ImageUploadField({
  label,
  value,
  onChange,
  folder = "uploads",
  helperText,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  helperText?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, WebP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be under 10 MB.");
      return;
    }

    setUploading(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const ext = file.name.split(".").pop()?.toLowerCase() || "webp";
      const safeName = file.name
        .replace(/\.[^.]+$/, "")
        .replace(/[^a-zA-Z0-9_-]/g, "_")
        .slice(0, 40);
      const path = `${folder}/${Date.now()}_${safeName}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("gstucc-media")
        .upload(path, file, { cacheControl: "3600", upsert: false });

      if (uploadErr) {
        setError(uploadErr.message);
        return;
      }

      const { data } = supabase.storage.from("gstucc-media").getPublicUrl(path);
      if (data?.publicUrl) {
        onChange(data.publicUrl);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-[#232935]">{label}</label>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        {value && (
          <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-[#CDE0DD] bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt={label} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Remove image"
              className="absolute top-1 right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-white hover:bg-red-600 cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        <div className="flex flex-1 flex-wrap items-center gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/... or https://..."
            className="min-w-[180px] flex-1 rounded-xl border border-[#CDE0DD] bg-white px-3 py-2 text-xs text-[#232935] focus:border-[#17595D] focus:outline-none"
          />
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleFile(f);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#17595D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#063F38] disabled:opacity-60 transition-colors cursor-pointer shrink-0"
          >
            {uploading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <Upload className="h-3.5 w-3.5" />
                <span>Upload Photo</span>
              </>
            )}
          </button>
        </div>
      </div>
      {helperText && <p className="text-[11px] text-[#4A5A6A]">{helperText}</p>}
      {error && <p className="text-[11px] font-medium text-red-600">{error}</p>}
    </div>
  );
}
