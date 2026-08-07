import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { categoryGroups } from "@/data/categories";

export function CategoryNav() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="relative hidden border-b border-gold/40 bg-card/80 backdrop-blur-md md:block">
      <ul
        className="mx-auto flex max-w-6xl items-center justify-center gap-1 px-5"
        onMouseLeave={() => setOpen(null)}
      >
        {categoryGroups.map((g) => (
          <li key={g.slug} onMouseEnter={() => setOpen(g.slug)}>
            <Link
              to="/collections/$group"
              params={{ group: g.slug }}
              className={`flex items-center gap-1 px-4 py-3 text-[11px] tracking-[0.18em] uppercase transition-colors ${
                open === g.slug ? "text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              {g.name}
              <ChevronDown size={12} />
            </Link>

            <AnimatePresence>
              {open === g.slug && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full left-0 z-40 w-full border-y border-gold/40 bg-card shadow-[var(--shadow-soft)]"
                >
                  <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 md:grid-cols-[220px_1fr]">
                    <div>
                      <p className="font-display text-2xl text-primary">{g.name}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{g.blurb}</p>
                      <span className="mt-4 block h-px w-16 bg-[image:var(--gradient-gold)]" />
                    </div>
                    <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                      {g.items.map((c) => (
                        <li key={c.slug}>
                          <Link
                            to="/category/$slug"
                            params={{ slug: c.slug }}
                            className="block rounded-xl px-3 py-2 transition-colors hover:bg-secondary"
                          >
                            <span className="block text-sm text-primary">{c.name}</span>
                            <span className="block text-xs text-muted-foreground">
                              {c.blurb}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
    </div>
  );
}
