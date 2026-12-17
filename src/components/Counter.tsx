import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

interface Props {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail?: string;
}

export default function Counter({ value, prefix = "", suffix = "", label, detail }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <div ref={ref} className="card-surface flex flex-col gap-1.5 p-5 sm:p-6">
      <span className="font-display text-4xl font-bold tracking-tight text-foreground tabular-nums sm:text-5xl">
        <span aria-hidden="true">{prefix}{display}{suffix}</span>
        <span className="sr-only">{prefix}{value}{suffix}</span>
      </span>
      <span className="text-sm font-semibold text-foreground">{label}</span>
      {detail && <span className="text-xs leading-relaxed text-muted-foreground">{detail}</span>}
    </div>
  );
}
