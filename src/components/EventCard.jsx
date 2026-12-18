import { CalendarDays, Clock, MapPin } from "lucide-react";

const tones = {
  pink: {
    banner: "bg-[#FDE7EE] dark:bg-[#3a2230]",
    month: "text-rose-600 dark:text-rose-300",
    badge: "bg-[#0F6E3D] text-white",
  },
  gray: {
    banner: "bg-[#EEEDF4] dark:bg-[#2a2740]",
    month: "text-ink dark:text-white",
    badge: "bg-[#1D1C2F] text-white",
  },
  lavender: {
    banner: "bg-[#EDE9FE] dark:bg-[#2b2547]",
    month: "text-primary dark:text-[#b9a8ff]",
    badge: "bg-[#1D1C2F] text-white",
  },
  blue: {
    banner: "bg-[#E3F0FE] dark:bg-[#1d2b45]",
    month: "text-sky-600 dark:text-sky-300",
    badge: "bg-[#1D1C2F] text-white",
  },
  green: {
    banner: "bg-[#E2F4EA] dark:bg-[#1b3229]",
    month: "text-emerald-700 dark:text-emerald-300",
    badge: "bg-[#1D1C2F] text-white",
  },
  peach: {
    banner: "bg-[#FCEBD9] dark:bg-[#3a2a1d]",
    month: "text-amber-700 dark:text-amber-300",
    badge: "bg-[#1D1C2F] text-white",
  },
};

const clubTones = {
  pink: "text-rose-600 dark:text-rose-300",
  gray: "text-ink/80 dark:text-white/70",
  lavender: "text-primary dark:text-[#b9a8ff]",
  blue: "text-sky-600 dark:text-sky-300",
  green: "text-emerald-700 dark:text-emerald-300",
  peach: "text-amber-800 dark:text-amber-300",
};

export default function EventCard({ event, onViewDetails }) {
  const tone = tones[event.tone] ?? tones.lavender;
  const free = event.price.toLowerCase() === "free";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-black/[0.03] dark:bg-[#1b1830] dark:ring-white/10">
      <div className={`relative flex items-start justify-between px-4 pb-6 pt-4 ${tone.banner}`}>
        <div className="flex h-[72px] w-[54px] flex-col items-center justify-center rounded-xl bg-white shadow-sm dark:bg-[#0f0d1c]">
          <span className={`text-[9px] font-bold uppercase tracking-wide ${tone.month}`}>
            {event.month}
          </span>
          <span className="text-lg font-extrabold leading-none text-ink dark:text-white">
            {event.day}
          </span>
          <span className="text-[8px] font-medium text-muted dark:text-white/50">
            {event.year}
          </span>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
            free ? "bg-[#0F6E3D] text-white" : "bg-[#1D1C2F] text-white"
          }`}
        >
          {event.price}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4">
        <p className={`text-[11px] font-semibold ${clubTones[event.tone] ?? "text-primary"}`}>
          {event.club}
        </p>
        <h3 className="mt-1 text-base font-bold leading-snug text-ink dark:text-white">
          {event.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-muted dark:text-white/60">
          {event.description}
        </p>

        <div className="mt-3.5 space-y-1.5 text-[10px] text-muted dark:text-white/60">
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 shrink-0" />
            <span className="truncate">{event.venue}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3 shrink-0" />
            <span>{event.time}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onViewDetails?.(event)}
          className="mt-4 flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-primary text-[11px] font-semibold text-white transition hover:bg-primary-hover"
        >
          View details
        </button>
      </div>
    </article>
  );
}