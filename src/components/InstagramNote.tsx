import { Instagram } from "lucide-react";

export function InstagramNote() {
  return (
    <div className="mt-16 flex flex-col items-center gap-4 rounded-[1.75rem] border border-gold/50 bg-[image:var(--gradient-cream)] px-6 py-10 text-center shadow-[var(--shadow-card)]">
      <p className="text-[10px] tracking-[0.24em] text-gold uppercase">
        Orders via Instagram currently
      </p>
      <h2 className="font-display text-3xl text-primary">
        Website orders coming soon
      </h2>
      <p className="max-w-xl text-sm text-muted-foreground">
        Everything is fully customised — tell us the occasion, theme and colours
        and we'll handcraft it for you. Return gifts and bulk orders welcome.
      </p>
      <a
        href="https://instagram.com/neerus.studio"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
      >
        <Instagram size={14} /> Message @neerus.studio
      </a>
    </div>
  );
}
