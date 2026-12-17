import { useDeferredValue, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {ArrowUpRight, CalendarDays, Search, SlidersHorizontal} from
  '@/components/icons';

export interface EventItem {
  id: string;
  title: string;
  summary: string;
  year: number;
  type: "hackathon" | "event" | "community";
  dateLabel?: string;
  role?: string;
  coverImage?: string;
  coverAlt?: string;
  tags: string[];
  stats: { label: string; value: string }[];
  featured: boolean;
}

const filters = [
  { value: "all", label: "All" },
  { value: "event", label: "Events" },
  { value: "hackathon", label: "Hackathons" },
  { value: "community", label: "Community" },
] as const;

const typeLabel: Record<string, string> = {
  event: "Event",
  hackathon: "Hackathon",
  community: "Community",
};

export default function EventsExplorer({ events }: { events: EventItem[] }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const counts = {
    all: events.length,
    event: events.filter((event) => event.type === "event").length,
    hackathon: events.filter((event) => event.type === "hackathon").length,
    community: events.filter((event) => event.type === "community").length,
  };

  const filtered = events.filter((event) => {
    if (filter !== "all" && event.type !== filter) return false;
    if (!deferredQuery) return true;
    const haystack = [event.title, event.summary, event.year.toString(), event.dateLabel ?? "", event.role ?? "", ...event.tags, ...event.stats.map((stat) => stat.label + " " + stat.value)].join(" ").toLowerCase();
    return haystack.includes(deferredQuery);
  });

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card/70 p-4 shadow-card backdrop-blur sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="mr-1 size-4 text-muted-foreground" aria-hidden="true" />
          {filters.map((option) => {
            const active = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setFilter(option.value)}
                aria-pressed={active}
                className={"chip-btn relative min-h-10 cursor-pointer rounded-full px-3.5 text-sm font-medium " + (active ? "text-primary-foreground" : "text-muted-foreground hover:-translate-y-0.5 hover:text-foreground")}
              >
                {active && (
                  <motion.span layoutId="events-filter-pill" className="absolute inset-0 rounded-full bg-primary" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }} />
                )}
                <span className="relative">
                  {option.label}
                  <span className={"ml-1.5 font-mono text-[11px] " + (active ? "opacity-80" : "opacity-60")}>{counts[option.value]}</span>
                </span>
              </button>
            );
          })}
        </div>
        <label className="relative block">
          <span className="sr-only">Search events</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search events, hackathons, tags…"
            className="search-input min-h-11 w-full rounded-xl border border-border bg-background/70 py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </label>
      </div>

      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "result" : "results"}
      </p>

      <motion.div layout={!reduce} className="mt-4 grid gap-5 sm:grid-cols-2">
        <AnimatePresence initial={false} mode="popLayout">
          {filtered.map((event, index) => (
            <motion.article
              key={event.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
              transition={reduce ? { duration: 0 } : { duration: 0.28, delay: Math.min(index * 0.045, 0.18), ease: [0.22, 1, 0.36, 1] }}
              className="card-surface card-lift group overflow-hidden"
            >
              <a href={`/events/${event.id}`} className="flex h-full flex-col">
                <div style={{ viewTransitionName: `event-cover-${event.id}` } as CSSProperties} className="relative aspect-[16/10] overflow-hidden bg-muted">
                  {event.coverImage ? (
                    <img
                      src={event.coverImage}
                      alt={event.coverAlt ?? event.title}
                      width="960"
                      height="600"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,var(--glow-a),transparent_65%),radial-gradient(circle_at_80%_80%,var(--glow-b),transparent_60%)]">
                      <span className="font-display text-5xl font-bold text-primary/50">{event.year}</span>
                    </div>
                  )}
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-background/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-foreground backdrop-blur">{typeLabel[event.type]}</span>
                    {event.featured && <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-foreground">Featured</span>}
                  </div>
                  <span className="absolute right-4 top-4 rounded-full bg-background/85 px-2.5 py-1 font-mono text-[11px] text-foreground backdrop-blur">{event.year}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted-foreground">
                    {event.dateLabel && (
                      <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" aria-hidden="true" />{event.dateLabel}</span>
                    )}
                    {event.role && <span>{event.role}</span>}
                  </div>
                  <h2 style={{ viewTransitionName: `event-title-${event.id}` } as CSSProperties} className="mt-2.5 font-display text-xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-primary sm:text-2xl">{event.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{event.summary}</p>
                  {event.stats.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {event.stats.slice(0, 3).map((stat) => (
                        <span key={stat.label} className="badge normal-case tracking-normal">
                          <span className="text-foreground">{stat.value}</span>
                          <span>{stat.label}</span>
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {event.tags.map((tag) => (
                      <span key={tag} className="rounded-md bg-muted px-2 py-1 text-[11px] text-muted-foreground">{tag}</span>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-primary">
                    Read event
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="card-surface mt-4 flex flex-col items-center gap-2 px-6 py-12 text-center">
          <p className="font-display text-xl font-semibold">No events match that search</p>
          <p className="text-sm text-muted-foreground">Try a different keyword or clear the filters.</p>
          <button type="button" onClick={() => { setQuery(""); setFilter("all"); }} className="btn btn-outline btn-sm mt-2 cursor-pointer">Clear filters</button>
        </div>
      )}
    </div>
  );
}
