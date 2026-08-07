import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Instagram, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { AnnouncementBar } from "./AnnouncementBar";
import { CategoryNav } from "./CategoryNav";
import { categoryGroups } from "@/data/categories";

const links = [
  { to: "/", label: "Home" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <AnnouncementBar />
      <div className="glass-panel border-x-0 border-t-0">
        <nav className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 md:flex md:justify-between">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <Logo />
            <span className="min-w-0">
              <span className="block truncate font-display text-lg leading-tight font-semibold tracking-[0.14em] text-primary uppercase">
                Neeru's Studio
              </span>
              <span className="block truncate text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                Handmade with love
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  activeProps={{ className: "text-primary after:scale-x-100" }}
                  className="relative text-sm tracking-wide text-muted-foreground transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:text-primary hover:after:scale-x-100"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://instagram.com/neerus.studio"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-[11px] tracking-[0.16em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
              >
                <Instagram size={13} /> Order
              </a>
            </li>
          </ul>

          <button
            className="justify-self-end rounded-full border border-gold/50 p-2 text-primary md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {open && (
          <div className="max-h-[70vh] overflow-y-auto border-t border-gold/30 px-5 pb-6 md:hidden">
            <ul className="flex flex-col gap-1 py-2">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-sm text-muted-foreground"
                    activeProps={{ className: "text-primary" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            {categoryGroups.map((g) => (
              <div key={g.slug} className="border-t border-gold/20 py-3">
                <p className="text-[10px] tracking-[0.2em] text-gold uppercase">
                  {g.name}
                </p>
                <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                  {g.items.map((c) => (
                    <li key={c.slug}>
                      <Link
                        to="/category/$slug"
                        params={{ slug: c.slug }}
                        onClick={() => setOpen(false)}
                        className="block py-1 text-sm text-muted-foreground"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
      <CategoryNav />
    </header>
  );
}
