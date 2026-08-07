import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="relative overflow-hidden rounded-[2rem] border border-gold/50 bg-primary px-8 py-16 text-center shadow-[var(--shadow-soft)]">
        <p className="text-xs tracking-[0.24em] text-gold uppercase">
          Ready when you are
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl text-primary-foreground md:text-5xl">
          Let's build a bouquet that
          <span className="mt-1 block font-script text-5xl text-gold md:text-6xl">
            never says goodbye
          </span>
        </h2>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to="/collections"
            className="rounded-full bg-[image:var(--gradient-gold)] px-7 py-3 text-xs tracking-[0.18em] text-primary uppercase"
          >
            Explore collections
          </Link>
          <a
            href="https://instagram.com/neerus.studio"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-7 py-3 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-colors hover:bg-gold hover:text-primary"
          >
            <Instagram size={14} /> Message us
          </a>
        </div>
      </div>
    </section>
  );
}