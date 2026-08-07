import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import cardTrio from "@/assets/keepsake-card-trio.asset.json";
import lavenderAlt from "@/assets/lavender-card-alt.asset.json";
import pinkBlossom from "@/assets/pink-blossom-bouquet.asset.json";

const festive = [
  {
    name: "Diwali Glow Edit",
    copy: "Marigold golds, tiny diyas and gold-foil wraps for the festival of lights.",
    image: cardTrio.url,
    tag: "Diwali",
  },
  {
    name: "Rakhi Keepsakes",
    copy: "Lavender bundles and hand-tied rakhis that stay long after the sweets.",
    image: lavenderAlt.url,
    tag: "Raksha Bandhan",
  },
  {
    name: "Valentine Blush Box",
    copy: "Blush lilies, pearl collars and a handwritten note in gold ink.",
    image: pinkBlossom.url,
    tag: "Valentine's",
  },
];

export function FestiveSection() {
  return (
    <section className="relative overflow-hidden border-y border-gold/40 bg-[image:var(--gradient-cream)] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Festive collection"
            title="Made for the seasons you celebrate"
            copy="Limited festive edits, hand-twisted in small batches and dispatched in gift-ready boxes."
          />
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
          >
            <Sparkles size={14} /> Shop festive
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {festive.map((f, i) => (
            <motion.article
              key={f.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="group overflow-hidden rounded-[1.75rem] border border-gold/40 bg-card shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <img
                  src={f.image}
                  alt={f.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[image:var(--gradient-gold)] px-3 py-1 text-[10px] tracking-[0.16em] text-primary uppercase">
                  {f.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-primary">{f.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.copy}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}