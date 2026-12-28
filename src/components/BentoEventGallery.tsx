"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/events";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export function BentoEventGallery({
  items = GALLERY_ITEMS,
  showMarquee = true,
  showGrid = true,
}: {
  items?: GalleryItem[];
  showMarquee?: boolean;
  showGrid?: boolean;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const safeItems = items.length > 0 ? items : GALLERY_ITEMS;
  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? safeItems[selectedIndex] ?? null : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % safeItems.length : null));
      if (e.key === "ArrowLeft")
        setSelectedIndex((prev) =>
          prev !== null ? (prev - 1 + safeItems.length) % safeItems.length : null
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, safeItems.length]);

  const half = Math.max(1, Math.ceil(safeItems.length / 2));
  const rowASeed = safeItems.slice(0, half);
  const rowBSeed = safeItems.slice(Math.max(0, half - 1));
  const rowA = [...rowASeed, ...rowASeed];
  const rowB = [...rowBSeed, ...rowBSeed];

  return (
    <div className="space-y-12">
      {/* Dual-Row Continuous Photo Marquee — Clean Name + Date only; click to open full description popup */}
      {showMarquee && (
        <div className="marquee-pause space-y-4 overflow-hidden">
          <div className="animate-marquee-left gap-4">
            {rowA.map((item, idx) => (
              <button
                key={`marquee-a-${item.id}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(safeItems.findIndex((g) => g.id === item.id))}
                className="group relative h-52 sm:h-60 w-[300px] sm:w-[360px] shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 text-left shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5c61]"
              >
                <Image
                  src={item.url}
                  alt={item.title}
                  fill
                  loading="eager"
                  sizes="360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#232935]/95 via-[#063F38]/40 via-[45%] to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white drop-shadow-sm">
                  <p className="text-[11px] font-mono text-[#5EEAD4]">{item.date}</p>
                  <p className="mt-0.5 font-[family-name:var(--font-lexend)] text-sm font-semibold line-clamp-1">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="animate-marquee-right gap-4">
            {rowB.map((item, idx) => (
              <button
                key={`marquee-b-${item.id}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(safeItems.findIndex((g) => g.id === item.id))}
                className="group relative h-48 sm:h-56 w-[280px] sm:w-[340px] shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 text-left shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5c61]"
              >
                <Image
                  src={item.url}
                  alt={item.title}
                  fill
                  loading="eager"
                  sizes="340px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#232935]/95 via-[#063F38]/40 via-[45%] to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white drop-shadow-sm">
                  <p className="text-[11px] font-mono text-[#5EEAD4]">{item.date}</p>
                  <p className="mt-0.5 font-[family-name:var(--font-lexend)] text-sm font-semibold line-clamp-1">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bento Gallery Mosaic Grid — Clean Date + Name only; click for full popup */}
      {showGrid && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 auto-rows-[210px]">
          {safeItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-left shadow-sm cursor-pointer transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5c61]",
                item.span || "md:col-span-1"
              )}
            >
              <Image
                src={item.url}
                alt={item.title}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#232935]/95 via-[#063F38]/40 via-[46%] to-transparent opacity-95 transition-opacity duration-200 group-hover:opacity-100" />
              <div className="absolute top-3 right-3 rounded-full bg-black/50 p-2 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 backdrop-blur-sm">
                <Expand className="h-4 w-4" />
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 text-white drop-shadow-sm">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#5EEAD4]">
                  <Calendar className="h-3 w-3" />
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-1 font-[family-name:var(--font-lexend)] text-sm sm:text-base font-semibold leading-snug line-clamp-2">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Event Detail Modal Lightbox Portaled to document.body */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {selectedItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                role="dialog"
                aria-modal="true"
                aria-label={selectedItem.title}
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#060d13]/92 p-4 backdrop-blur-md"
                onClick={() => setSelectedIndex(null)}
              >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-teal-500/30 bg-[#0b151e] text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={selectedItem.url}
                  alt={selectedItem.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5EEAD4]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{selectedItem.date}</span>
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-lexend)] text-lg font-bold">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedItem.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev !== null
                          ? (prev - 1 + safeItems.length) % safeItems.length
                          : 0
                      )
                    }
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/15 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev !== null ? (prev + 1) % safeItems.length : 0
                      )
                    }
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/15 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close lightbox"
                    onClick={() => setSelectedIndex(null)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#17595D] text-white hover:bg-[#063F38] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
