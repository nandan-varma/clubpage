import { useEffect, useState } from "react";
import { Moon, Sun } from "@/components/icons";
import { motion, useReducedMotion } from "motion/react";

type Theme = "light" | "dark";

function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export default function ThemeToggle() {
  const reduce = useReducedMotion();
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const sync = () => setTheme(currentTheme());
    sync();
    document.addEventListener("astro:after-swap", sync);
    document.addEventListener("metarics:themechange", sync);
    return () => {
      document.removeEventListener("astro:after-swap", sync);
      document.removeEventListener("metarics:themechange", sync);
    };
  }, []);

  function toggle() {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.toggle("dark", next === "dark");
    root.setAttribute("data-theme", next);
    root.style.colorScheme = next;
    try {
      localStorage.setItem("metarics-theme", next);
    } catch {
      // storage may be unavailable; theme still applies for the session
    }
    setTheme(next);
    document.dispatchEvent(new CustomEvent("metarics:themechange", { detail: next }));
  }

  const isDark = theme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      data-theme-toggle
      data-theme-state={theme}
      className="theme-toggle inline-flex size-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-card/70 text-foreground transition-colors hover:border-primary/50 hover:bg-card active:scale-95"
      whileTap={reduce ? undefined : { scale: 0.9 }}
      whileHover={reduce ? undefined : { rotate: -8 }}
    >
      <span key={theme} className="theme-toggle-icon inline-flex">
        {isDark ? <Sun className="size-[18px]" aria-hidden="true" /> : <Moon className="size-[18px]" aria-hidden="true" />}
      </span>
    </motion.button>
  );
}
