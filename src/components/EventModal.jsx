"use client";

import { useEffect } from "react";
import { CalendarDays, Clock, MapPin, Tag, X } from "lucide-react";

export default function EventModal({ event, onClose }) {
  useEffect(() => {
    if (!event) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={event.title}
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-up w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-float dark:bg-[#1c1930] dark:ring-1 dark:ring-white/10"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EFECF7] px-5 py-4 dark:border-white/10">
          <div>
            <p className="text-[11px] font-semibold text-primary dark:text-[#b9a8ff]">
              {event.club}
            </p>
            <h3 className="mt-0.5 text-lg font-bold text-ink dark:text-white">
              {event.title}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close details"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-muted transition hover:text-ink dark:bg-white/10 dark:text-white/60 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 py-4">
          <p className="text-[13px] leading-relaxed text-muted dark:text-white/60">
            {event.longDescription ?? event.description}
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-3 text-[12px]">
            <div className="rounded-xl bg-surface p-3 dark:bg-white/[0.06]">
              <dt className="flex items-center gap-1.5 text-[10px] font-medium text-muted dark:text-white/50">
                <CalendarDays className="h-3.5 w-3.5" /> Date
              </dt>
              <dd className="mt-1 font-semibold text-ink dark:text-white">
                {event.dateLabel ??
                  `${event.month} ${event.day}, ${event.year}`}
              </dd>
            </div>
            <div className="rounded-xl bg-surface p-3 dark:bg-white/[0.06]">
              <dt className="flex items-center gap-1.5 text-[10px] font-medium text-muted dark:text-white/50">
                <Clock className="h-3.5 w-3.5" /> Time
              </dt>
              <dd className="mt-1 font-semibold text-ink dark:text-white">
                {event.time}
              </dd>
            </div>
            <div className="rounded-xl bg-surface p-3 dark:bg-white/[0.06]">
              <dt className="flex items-center gap-1.5 text-[10px] font-medium text-muted dark:text-white/50">
                <MapPin className="h-3.5 w-3.5" /> Venue
              </dt>
              <dd className="mt-1 font-semibold text-ink dark:text-white">
                {event.venue}
              </dd>
            </div>
            <div className="rounded-xl bg-surface p-3 dark:bg-white/[0.06]">
              <dt className="flex items-center gap-1.5 text-[10px] font-medium text-muted dark:text-white/50">
                <Tag className="h-3.5 w-3.5" /> Entry
              </dt>
              <dd className="mt-1 font-semibold text-ink dark:text-white">
                {event.price}
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex gap-3 border-t border-[#EFECF7] px-5 py-4 dark:border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="h-10 flex-1 rounded-xl border border-[#E7E3F2] text-[13px] font-semibold text-ink transition hover:bg-surface dark:border-white/15 dark:text-white dark:hover:bg-white/10"
          >
            Close
          </button>
          <button
            type="button"
            className="h-10 flex-1 rounded-xl bg-primary text-[13px] font-semibold text-white transition hover:bg-primary-hover"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}