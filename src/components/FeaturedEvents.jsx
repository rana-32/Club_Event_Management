"use client";

import { useState } from "react";
import EventArt from "@/components/EventArt";
import EventModal from "@/components/EventModal";
import { featuredEvents } from "@/data/home";

const artKinds = ["garden", "wildlife", "cpp"];

export default function FeaturedEvents() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="grid gap-5 md:grid-cols-3">
        {featuredEvents.map((event, index) => (
          <article
            key={event.id}
            className="flex flex-col overflow-hidden rounded-xl bg-white shadow-card ring-1 ring-black/[0.03] dark:bg-[#1b1830] dark:ring-white/10"
          >
            <div className="h-[126px] w-full">
              <EventArt kind={artKinds[index]} />
            </div>
            <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
              <h3 className="text-[15px] font-bold leading-snug text-ink dark:text-white">
                {event.title}
              </h3>
              <p className="mt-1 text-[10px] font-medium text-muted dark:text-white/60">
                {event.when}
              </p>
              <p
                className={`mt-2 text-[11px] font-semibold ${
                  event.price.toLowerCase() === "free"
                    ? "text-rose-500"
                    : "text-rose-500"
                }`}
              >
                {event.price}
              </p>
              <p className="mt-0.5 text-[10px] font-medium text-primary dark:text-[#b9a8ff]">
                Hosted by Comptron
              </p>
              <button
                type="button"
                onClick={() => setSelected(event)}
                className="mt-3 flex h-9 w-full items-center justify-center rounded-lg bg-primary text-[11px] font-semibold text-white transition hover:bg-primary-hover"
              >
                View details
              </button>
            </div>
          </article>
        ))}
      </div>
      <EventModal event={selected} onClose={() => setSelected(null)} />
    </>
  );
}