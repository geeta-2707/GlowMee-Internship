const stats = [
  { v: "500+", l: "Bouquets delivered" },
  { v: "12", l: "Cities shipped to" },
  { v: "4.9★", l: "Average rating" },
  { v: "100%", l: "Handmade at home" },
];

export function StatsSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <div className="grid gap-6 rounded-[2rem] border border-gold/40 bg-card p-10 shadow-[var(--shadow-card)] sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="text-center">
            <p className="font-display text-4xl text-primary">{s.v}</p>
            <p className="mt-1 text-xs tracking-[0.18em] text-muted-foreground uppercase">
              {s.l}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}