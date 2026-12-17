import { useEffect, useState } from "react";
import {Moon, Sun} from
  '@/components/icons';
import { motion, useReducedMotion } from "motion/react";

export default function ThemeToggle() {
  const reduce = useReducedMotion();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  function toggle() {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("metarics-theme", next);
    } catch {
      // storage may be unavailable; theme still applies for the session
    }
    setTheme(next);
  }

  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex size-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-card/70 text-foreground transition-colors hover:border-primary/50 hover:bg-card"
      whileTap={reduce ? undefined : { scale: 0.9 }}
      whileHover={reduce ? undefined : { rotate: -8 }}
    >
      {theme === "dark" ? (
        <Sun className="size-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="size-[18px]" aria-hidden="true" />
      )}
    </motion.button>
  );
}
