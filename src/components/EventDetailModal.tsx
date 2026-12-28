"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, MapPin, UserCheck, X } from "lucide-react";

export interface EventPopupItem {
  title: string;
  date: string;
  image: string;
  description: string;
  venue?: string;
  speakerOrPartner?: string;
}

const emptySubscribe = () => () => {};

export function EventDetailModal({
  event,
  onClose,
}: {
  event: EventPopupItem | null;
  onClose: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [event, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {event && (
        <motion.div
          key="event-detail-modal"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-label={event.title}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0c171e]/88 p-4 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={prefersReduced ? false : { scale: 0.95, y: 14 }}
            animate={{ scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#CDE0DD]/30 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close event details"
              className="absolute top-3.5 right-3.5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#18212C]/80 text-white backdrop-blur-sm transition-colors hover:bg-[#17595D] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full shrink-0 bg-[#121822]">
              <Image
                src={event.image}
                alt={event.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>

            <div className="overflow-y-auto p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#17595D]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Calendar className="h-3.5 w-3.5" />
                  {event.date}
                </span>
                {event.venue && (
                  <span className="inline-flex items-center gap-1.5 text-[#4A5A6A]">
                    <MapPin className="h-3.5 w-3.5 text-[#17595D]" />
                    {event.venue}
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 font-[family-name:var(--font-lexend)] text-xl sm:text-2xl font-bold leading-snug text-[#232935]">
                {event.title}
              </h3>

              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4A5A6A] whitespace-pre-line">
                {event.description}
              </p>

              {event.speakerOrPartner && (
                <div className="mt-5 flex items-center gap-2 border-t border-[#E7F1EF] pt-4 text-xs sm:text-sm text-[#232935]">
                  <UserCheck className="h-4 w-4 text-[#17595D] shrink-0" />
                  <span className="font-medium">{event.speakerOrPartner}</span>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
