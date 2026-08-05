import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";
import lily from "@/assets/lily-lights-bouquet.asset.json";
import sunflower from "@/assets/sunflower-bouquet.asset.json";
import pink from "@/assets/pink-blossom-bouquet.asset.json";
import tulip from "@/assets/tulip-mini-bouquet.asset.json";
import orchid from "@/assets/orchid-blossom-card.asset.json";
import pens from "@/assets/flower-pens.asset.json";
import spiderman from "@/assets/spiderman-crochet.asset.json";
import lavender from "@/assets/lavender-card.asset.json";

const shots = [
  { src: lily.url, alt: "Lilac lily bouquet with fairy lights" },
  { src: sunflower.url, alt: "Sunflower and daisy bouquet in newsprint" },
  { src: pink.url, alt: "Pink blossom bouquet with pearl collar" },
  { src: tulip.url, alt: "Tulip mini bouquet with gold bow" },
  { src: orchid.url, alt: "Orchid and cherry blossom keepsake card" },
  { src: lavender.url, alt: "Lavender keepsake card" },
  { src: spiderman.url, alt: "Hand-crocheted hanging hero toy" },
  { src: pens.url, alt: "Blossom pen set" },
];

export function GallerySection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        center
        eyebrow="The studio gallery"
        title="Every piece, photographed at home"
        copy="No stock photos — what you see is exactly what leaves our table."
      />
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {shots.map((s, i) => (
          <motion.figure
            key={s.src}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
            className={`overflow-hidden rounded-2xl border border-gold/40 bg-secondary ${
              i % 5 === 0 ? "row-span-2 aspect-3/4 md:aspect-2/3" : "aspect-square"
            }`}
          >
            <img
              src={s.src}
              alt={s.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.figure>
        ))}
      </div>
    </section>
  );
}