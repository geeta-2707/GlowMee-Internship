import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { categoryGroups } from "@/data/categories";
import lilyLights from "@/assets/lily-lights-bouquet.asset.json";
import spiderman from "@/assets/spiderman-crochet.asset.json";
import lavenderAlt from "@/assets/lavender-card-alt.asset.json";
import cardTrio from "@/assets/keepsake-card-trio.asset.json";
import tulipMini from "@/assets/tulip-mini-bouquet.asset.json";
import pinkBlossom from "@/assets/pink-blossom-bouquet.asset.json";

const covers: Record<string, string> = {
  bouquets: lilyLights.url,
  dolls: spiderman.url,
  "home-decor": lavenderAlt.url,
  accessories: tulipMini.url,
  gifting: cardTrio.url,
  pooja: pinkBlossom.url,
};

export function CollectionsSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        center
        eyebrow="What we create"
        title="Explore our collections"
        copy="Pick a collection to see everything inside it — every piece is handmade to order and fully customisable."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categoryGroups.map((g, i) => (
          <motion.div
            key={g.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
          >
            <Link
              to="/collections/$group"
              params={{ group: g.slug }}
              className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold/40 bg-card shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-soft)]"
            >
              <div className="aspect-4/3 overflow-hidden">
                <img
                  src={covers[g.slug]}
                  alt={g.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl text-primary">{g.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{g.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.slice(0, 3).map((c) => (
                    <li
                      key={c.slug}
                      className="rounded-full border border-gold/50 px-3 py-1 text-[10px] tracking-[0.14em] text-muted-foreground uppercase"
                    >
                      {c.name}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-xs tracking-[0.18em] text-primary uppercase">
                  Explore <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
