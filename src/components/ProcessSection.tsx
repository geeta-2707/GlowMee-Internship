import { SectionHeading } from "./SectionHeading";

const steps = [
  { n: "01", t: "You tell us the story", c: "Occasion, colours, the person it's for." },
  { n: "02", t: "We shape every petal", c: "Each bloom is ribbed and twisted by hand." },
  { n: "03", t: "Arrange & wrap", c: "Palette-matched wrap, ribbon and gold accents." },
  { n: "04", t: "Note & dispatch", c: "A handwritten card, then dispatch updates on WhatsApp." },
];

export function ProcessSection() {
  return (
    <section className="border-y border-gold/40 bg-secondary/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="How it's made"
          title="Four slow, careful steps"
          copy="Most orders take three to five days — handmade takes the time it takes."
        />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li
              key={s.n}
              className="relative rounded-2xl border border-gold/40 bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <span className="font-script text-4xl text-gold">{s.n}</span>
              <h3 className="mt-3 text-sm tracking-[0.16em] text-primary uppercase">
                {s.t}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.c}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}