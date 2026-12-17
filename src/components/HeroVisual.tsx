import { useRef } from "react";
import {Activity, ClipboardCheck, Timer, Trophy} from
  '@/components/icons';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

const chips = [
  { icon: Activity, value: "+30%", label: "event participation", className: "-left-2 top-10 sm:-left-6", delay: 0 },
  { icon: ClipboardCheck, value: "150+", label: "projects reviewed", className: "-right-2 top-24 sm:-right-5", delay: 0.8 },
  { icon: Trophy, value: "4", label: "hackathons evaluated", className: "bottom-16 -left-2 sm:-left-7", delay: 1.5 },
  { icon: Timer, value: "48h", label: "deadline shipped", className: "bottom-6 right-0 sm:-right-4", delay: 2.1 },
] as const;

export default function HeroVisual() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 70, damping: 18 });
  const sy = useSpring(py, { stiffness: 70, damping: 18 });
  const rotateY = useTransform(sx, [-1, 1], [-7, 7]);
  const rotateX = useTransform(sy, [-1, 1], [6, -6]);

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    py.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  }
  function onLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto aspect-square w-full max-w-[540px] select-none"
      style={{ perspective: "1200px" }}
      aria-hidden="true"
    >
      <motion.div
        className="relative h-full w-full"
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-[4%] rounded-full bg-[radial-gradient(circle_at_50%_45%,var(--glow-a),transparent_68%)] blur-2xl" />
        <div className="absolute inset-[5%] rounded-full border border-border/70" />
        <div className="absolute inset-[17%] rounded-full border border-dashed border-primary/30 motion-safe:animate-[spin_50s_linear_infinite]" />
        <div className="absolute inset-[29%] rounded-full border border-border/80" />
        <div className="absolute inset-[16%] rounded-full border border-accent/20 motion-safe:animate-[pulse-ring_4.5s_ease-out_infinite]" />
        <div className="absolute inset-[16%] rounded-full border border-primary/20 motion-safe:animate-[pulse-ring_4.5s_ease-out_1.6s_infinite]" />

        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 480 480" fill="none">
          <defs>
            <linearGradient id="hero-line" x1="0" y1="0" x2="480" y2="480" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--primary)" stopOpacity="0.45" />
              <stop offset="1" stopColor="var(--accent)" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <g stroke="url(#hero-line)" strokeWidth="1.25" strokeLinecap="round">
            <path d="M92 132 L240 240 L388 108" opacity="0.8" />
            <path d="M88 338 L240 240 L392 356" opacity="0.65" />
            <path d="M132 74 L240 240 L118 402" opacity="0.5" />
            <path d="M356 78 L240 240 L372 414" opacity="0.5" />
          </g>
          <g>
            <circle cx="92" cy="132" r="5" fill="var(--primary)" />
            <circle cx="388" cy="108" r="4" fill="var(--accent)" />
            <circle cx="88" cy="338" r="4" fill="var(--accent)" />
            <circle cx="392" cy="356" r="5" fill="var(--primary)" />
            <circle cx="132" cy="74" r="3" fill="var(--foreground)" opacity="0.5" />
            <circle cx="356" cy="78" r="3" fill="var(--foreground)" opacity="0.5" />
            <circle cx="118" cy="402" r="3" fill="var(--foreground)" opacity="0.4" />
            <circle cx="372" cy="414" r="3" fill="var(--foreground)" opacity="0.4" />
          </g>
        </svg>

        <motion.div
          className="absolute left-1/2 top-1/2 flex size-[31%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-border bg-card/90 shadow-card backdrop-blur"
          animate={reduce ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <img src="/images/metarics-avatar.png" alt="" width="72" height="72" className="size-[46%] rounded-full border border-border/70 object-cover" />
          <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Metarics</span>
        </motion.div>

        {chips.map((chip) => {
          const Icon = chip.icon;
          return (
            <motion.div
              key={chip.label}
              className={"absolute hidden items-center gap-3 rounded-2xl border border-border bg-card/90 px-3.5 py-2.5 shadow-card backdrop-blur sm:flex " + chip.className}
              animate={reduce ? undefined : { y: [0, -9, 0] }}
              transition={{ duration: 6 + chip.delay, repeat: Infinity, ease: "easeInOut", delay: chip.delay }}
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-4" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-base font-bold">{chip.value}</span>
                <span className="text-[11px] text-muted-foreground">{chip.label}</span>
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
