import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "@/components/icons";

type Link = { href: string; label: string };

function isActive(href: string, path: string) {
  const clean = path.replace(/\/$/, "") || "/";
  return href === "/" ? clean === "/" : clean === href || clean.startsWith(href + "/");
}

export default function MobileMenu({ links, activePath }: { links: Link[]; activePath: string }) {
  const [open, setOpen] = useState(false);
  const [path, setPath] = useState(activePath);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPageLoad = () => {
      setPath(window.location.pathname);
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("astro:page-load", onPageLoad);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("astro:page-load", onPageLoad);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="inline-flex size-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-card/70 text-foreground transition-colors hover:border-primary/50 hover:bg-card active:scale-95"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-[4.5rem] z-40 cursor-default bg-background/50 backdrop-blur-sm"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              className="fixed inset-x-4 top-[4.75rem] z-50 rounded-2xl border border-border bg-card p-3 shadow-card"
              initial={reduce ? false : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="flex flex-col gap-1">
                {links.map((link, index) => {
                  const active = isActive(link.href, path);
                  return (
                    <motion.li
                      key={link.href}
                      initial={reduce ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.24, delay: 0.03 + index * 0.035, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <a
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={
                          "flex min-h-11 items-center justify-between rounded-xl px-3.5 text-base font-medium transition-colors " +
                          (active
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:bg-muted/70 hover:text-foreground")
                        }
                      >
                        {link.label}
                        {active && <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
