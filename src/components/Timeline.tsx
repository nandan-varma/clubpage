import { useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "@/components/icons";

export interface TimelineEntry {
  id: string;
  year: number;
  title: string;
  summary: string;
  kind: string;
  dateLabel?: string;
  highlight: boolean;
  sources?: { label: string; url?: string }[];
  html: string;
}

const kindLabel: Record<string, string> = {
  leadership: "Leadership",
  milestone: "Milestone",
  event: "Event",
  hackathon: "Hackathon",
  community: "Community",
};

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const reduce = useReducedMotion();
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start 35%", "end 85%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.03, 1]);
  const years = Array.from(new Set(entries.map((entry) => entry.year))).sort((a, b) => a - b);
  const [activeYear, setActiveYear] = useState(years[0] ?? 2021);

  return (
    <div ref={container} className="relative grid gap-10 lg:grid-cols-[160px_minmax(0,1fr)]">
      <aside className="hidden lg:block" aria-label="Jump to year">
        <div className="sticky top-28 flex flex-col gap-1.5">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Jump to year</p>
          {years.map((year) => {
            const active = activeYear === year;
            return (
              <a
                key={year}
                href={`#year-${year}`}
                onClick={() => setActiveYear(year)}
                className={"relative flex items-center gap-2.5 rounded-xl px-3 py-2 font-mono text-sm transition-colors " + (active ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
                aria-current={active ? "true" : undefined}
              >
                {active && !reduce && (
                  <motion.span layoutId="timeline-year-active" className="absolute inset-0 rounded-xl border border-border bg-card shadow-sm" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                {active && reduce && <span className="absolute inset-0 rounded-xl border border-border bg-card shadow-sm" />}
                <span className="relative flex items-center gap-2">
                  <span className={"size-1.5 rounded-full " + (active ? "bg-accent" : "bg-border")} aria-hidden="true" />
                  {year}
                </span>
              </a>
            );
          })}
        </div>
      </aside>

      <div className="relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border sm:left-[9px]" aria-hidden="true" />
        <motion.div
          className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-primary via-primary to-accent sm:left-[9px]"
          style={{ scaleY: reduce ? 1 : scaleY }}
          aria-hidden="true"
        />
        <div className="flex flex-col gap-14">
          {years.map((year) => {
            const items = entries.filter((entry) => entry.year === year);
            return (
              <section key={year} id={`year-${year}`} className="scroll-mt-28 pl-8 sm:pl-12">
                <motion.div
                  initial={false}
                  onViewportEnter={() => setActiveYear(year)}
                  viewport={{ amount: 0.35, margin: "0px 0px -25% 0px" }}
                >
                  <div className="relative mb-5 flex items-center gap-3">
                    <span className="absolute -left-8 top-1/2 size-[15px] -translate-y-1/2 rounded-full border-2 border-background bg-primary shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_18%,transparent)] sm:-left-12" aria-hidden="true" />
                    <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{year}</h2>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{items.length} {items.length === 1 ? "entry" : "entries"}</span>
                  </div>
                  <div className="flex flex-col gap-5">
                    {items.map((entry) => (
                      <article key={entry.id} className={"reveal card-surface p-5 sm:p-6 " + (entry.highlight ? "border-primary/35" : "")}>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="badge">{kindLabel[entry.kind] ?? entry.kind}</span>
                          {entry.dateLabel && <span className="font-mono text-[11px] text-muted-foreground">{entry.dateLabel}</span>}
                        </div>
                        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight sm:text-2xl">{entry.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.summary}</p>
                        {entry.html && (
                          <div className="prose-content prose-compact mt-4 text-sm" dangerouslySetInnerHTML={{ __html: entry.html }} />
                        )}
                        {entry.sources && entry.sources.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-border/70 pt-3">
                            {entry.sources.map((source) =>
                              source.url ? (
                                <a key={source.label} href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline">
                                  {source.label} <ArrowUpRight className="size-3" aria-hidden="true" />
                                </a>
                              ) : (
                                <span key={source.label} className="text-[11px] text-muted-foreground">{source.label}</span>
                              ),
                            )}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </motion.div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
