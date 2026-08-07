import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    q: "How long do the flowers last?",
    a: "Forever, with a gentle dusting now and then. They're pipe-cleaner blooms — no water, no wilting.",
  },
  {
    q: "Can I choose my own colours?",
    a: "Yes. Use the Customise page to pick blooms, stem count, palette, wrap and add-ons, and you'll get a live estimate.",
  },
  {
    q: "How long does an order take?",
    a: "Three to five days for ready designs, five to seven for large custom bouquets, plus shipping.",
  },
  {
    q: "Do you ship across India?",
    a: "We do. Every parcel is boxed with padding, and we share dispatch updates with you on Instagram or WhatsApp.",
  },
  {
    q: "Do you take bulk or wedding orders?",
    a: "Happily — message us on Instagram with dates and quantity and we'll plan the batch with you.",
  },
];

export function FaqSection() {
  return (
    <section className="border-y border-gold/40 bg-secondary/60 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Good to know"
          title="Questions we're asked most"
          copy="Anything else? Send us a message on Instagram — we reply the same day."
        />
        <div className="divide-y divide-gold/30">
          {faqs.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-primary">
                <span className="font-display text-xl">{f.q}</span>
                <span className="text-gold transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}