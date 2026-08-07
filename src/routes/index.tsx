import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Flower2, Gift, HandHeart, Home, Instagram } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import { AnnouncementCarousel } from "@/components/AnnouncementCarousel";
import { CollectionsSection } from "@/components/CollectionsSection";
import { FestiveSection } from "@/components/FestiveSection";
import { OccasionsSection } from "@/components/OccasionsSection";
import { GallerySection } from "@/components/GallerySection";
import { ProcessSection } from "@/components/ProcessSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { StatsSection } from "@/components/StatsSection";
import { InstagramNote } from "@/components/InstagramNote";
import hero from "@/assets/lily-lights-bouquet.asset.json";
import poster from "@/assets/studio-poster.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neeru's Studio — Handmade Gifts & Flowers That Last Forever" },
      {
        name: "description",
        content:
          "Handcrafted bouquets, crochet dolls, dream catchers, rakhis, magnets, lamps and pooja pieces. Fully customised for every occasion. Orders via Instagram.",
      },
      {
        property: "og:title",
        content: "Neeru's Studio — Handmade Gifts & Flowers That Last Forever",
      },
      {
        property: "og:description",
        content:
          "Handmade with love, crafted just for you. Bouquets, dolls, decor and accessories for every occasion.",
      },
    ],
  }),
  component: Index,
});

const values = [
  { icon: HandHeart, title: "Handmade", copy: "Crafted carefully by hand with love & patience." },
  { icon: Flower2, title: "Everlasting", copy: "Made to stay beautiful forever — no water needed." },
  { icon: Gift, title: "Perfect gift", copy: "Ideal for every occasion & every heart." },
  { icon: Home, title: "Home décor", copy: "Adds warmth, charm & positivity to your space." },
];

function Index() {
  return (
    <div>
      <AnnouncementCarousel />

      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              Handmade with love · Crafted just for you
            </p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] text-primary md:text-6xl">
              Small pieces,
              <span className="mt-2 block font-script text-6xl text-gold md:text-7xl">
                made with love,
              </span>
              created to last forever.
            </h1>
            <p className="mt-6 max-w-md text-muted-foreground">
              Bouquets, crochet dolls, dream catchers, accessories and pooja
              pieces — all handmade to order in Bangalore, fully customised to
              your theme and occasion.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/collections"
                className="rounded-full bg-primary px-7 py-3 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
              >
                Explore collections
              </Link>
              <a
                href="https://instagram.com/neerus.studio"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary px-7 py-3 text-xs tracking-[0.18em] text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Instagram size={14} /> Order on Instagram
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="relative"
          >
            <img
              src={hero.url}
              alt="Lilac lily bouquet made from pipe cleaners with fairy lights"
              className="w-full rounded-[2rem] border border-gold/50 object-cover shadow-[var(--shadow-soft)]"
            />
            <div className="glass-panel absolute -bottom-6 left-6 rounded-2xl px-5 py-4">
              <p className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                Bestseller
              </p>
              <p className="font-display text-lg text-primary">₹1,499</p>
            </div>
          </motion.div>
        </div>
      </section>

      <CollectionsSection />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              Featured
            </p>
            <h2 className="mt-2 font-display text-4xl text-primary">
              Loved by our customers
            </h2>
          </div>
          <Link
            to="/collections"
            className="text-xs tracking-[0.18em] text-primary uppercase underline decoration-gold decoration-1 underline-offset-8"
          >
            View all
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <StatsSection />
      <FestiveSection />

      <section className="border-y border-gold/40 bg-secondary/60 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <Icon size={18} />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm tracking-[0.16em] text-primary uppercase">
                  {title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <img
          src={poster.url}
          alt="Before and after: pipe cleaners becoming a sunflower arrangement"
          loading="lazy"
          className="w-full rounded-[2rem] border border-gold/50 shadow-[var(--shadow-card)]"
        />
        <div>
          <p className="text-xs tracking-[0.24em] text-gold uppercase">
            Our craft
          </p>
          <h2 className="mt-3 font-display text-4xl text-primary">
            It starts with imagination and a lot of heart
          </h2>
          <p className="mt-5 text-muted-foreground">
            Every piece begins as plain thread, wire or pipe cleaners. Each petal
            is shaped and set by hand, then arranged, wrapped and tied with
            ribbon before it reaches you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/about"
              className="rounded-full bg-primary px-7 py-3 text-xs tracking-[0.18em] text-primary-foreground uppercase"
            >
              About the studio
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-primary px-7 py-3 text-xs tracking-[0.18em] text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <OccasionsSection />
      <ProcessSection />
      <GallerySection />
      <FaqSection />
      <div className="mx-auto max-w-6xl px-5">
        <InstagramNote />
      </div>
      <CtaSection />
    </div>
  );
}
