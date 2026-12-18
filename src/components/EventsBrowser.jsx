"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import EventCard from "@/components/EventCard";
import EventModal from "@/components/EventModal";
import { categories, events } from "@/data/events";

export default function EventsBrowser() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [freeOnly, setFreeOnly] = useState(false);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((event) => {
      const matchesCategory = active === "All" || event.category === active;
      const matchesQuery =
        !q ||
        event.title.toLowerCase().includes(q) ||
        event.club.toLowerCase().includes(q);
      const matchesFree = !freeOnly || event.price.toLowerCase() === "free";
      return matchesCategory && matchesQuery && matchesFree;
    });
  }, [active, query, freeOnly]);

  return (
    <>
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="mt-5 rounded-2xl bg-navy px-5 py-6 sm:px-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-[24px] font-extrabold text-white sm:text-[28px]">
                Upcoming Events
              </h1>
              <p className="mt-1.5 text-[11px] text-white/60">
                Don&apos;t miss out on what&apos;s happening
              </p>
            </div>
            <div className="w-full sm:max-w-[240px]">
              <label
                htmlFor="event-search"
                className="mb-1.5 block text-[10px] font-medium text-white/60 dark:text-white/70"
              >
                Search by event title
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                <input
                  id="event-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Astronomy Night"
                  className="h-9 w-full rounded-lg border border-white/10 bg-white pl-9 pr-3 text-[11px] text-ink outline-none placeholder:text-muted/70 focus:ring-2 focus:ring-primary/40 dark:bg-white/10 dark:text-white dark:placeholder:text-white/40"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            <div className="flex w-max items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  className={`h-8 whitespace-nowrap rounded-full px-3.5 text-[11px] font-semibold transition ${
                    active === category
                      ? "bg-primary text-white shadow-sm"
                      : "bg-white text-ink/70 ring-1 ring-[#E9E5F4] hover:text-primary dark:bg-[#1b1830] dark:text-white/70 dark:ring-white/10 dark:hover:text-[#b9a8ff]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <label className="flex shrink-0 items-center gap-2 text-[11px] font-medium text-ink dark:text-white/80">
            <input
              type="checkbox"
              checked={freeOnly}
              onChange={(e) => setFreeOnly(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-[#D8D3E8] text-primary focus:ring-primary/30"
            />
            Free events only
          </label>
        </div>

        <h2 className="mt-5 text-[15px] font-bold text-ink dark:text-white">
          All Events ({filtered.length})
        </h2>

        {filtered.length > 0 ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onViewDetails={setSelected}
              />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl bg-white px-6 py-16 text-center shadow-card dark:bg-[#1b1830] dark:ring-1 dark:ring-white/10">
            <p className="text-sm font-semibold text-ink dark:text-white">
              No events found
            </p>
            <p className="mt-1 text-[12px] text-muted dark:text-white/60">
              Try a different search term or category.
            </p>
            <button
              type="button"
              onClick={() => {
                setActive("All");
                setQuery("");
                setFreeOnly(false);
              }}
              className="mt-4 h-9 rounded-lg bg-primary px-5 text-[12px] font-semibold text-white"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      <EventModal event={selected} onClose={() => setSelected(null)} />
    </>
  );
}