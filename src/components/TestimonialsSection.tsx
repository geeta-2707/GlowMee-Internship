import { motion } from "motion/react";
import { Star } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const reviews = [
  {
    quote:
      "The fairy-light lily bouquet was the highlight of my sister's birthday. It still sits on her desk.",
    name: "Aditi R.",
    city: "Pune",
  },
  {
    quote:
      "I ordered a custom Diwali set and the colours matched my living room perfectly. So carefully packed.",
    name: "Meghna S.",
    city: "Delhi",
  },
  {
    quote:
      "The crochet hero for my son is adorable and sturdy. Lovely handwritten note too.",
    name: "Farhan K.",
    city: "Bengaluru",
  },
];

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        center
        eyebrow="Kind words"
        title="Loved in homes across India"
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {reviews.map((r, i) => (
          <motion.blockquote
            key={r.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-panel flex h-full flex-col rounded-2xl p-6"
          >
            <div className="flex gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-4 flex-1 font-display text-lg leading-relaxed text-primary">
              “{r.quote}”
            </p>
            <footer className="mt-5 text-xs tracking-[0.16em] text-muted-foreground uppercase">
              {r.name} · {r.city}
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}