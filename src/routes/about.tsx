import { createFileRoute } from "@tanstack/react-router";
import { InstagramNote } from "@/components/InstagramNote";
import { ProcessSection } from "@/components/ProcessSection";
import { StatsSection } from "@/components/StatsSection";
import poster from "@/assets/studio-poster.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Neeru's Studio — Handmade in Bangalore" },
      {
        name: "description",
        content:
          "Neeru's Studio is a home studio in Bangalore making handmade bouquets, crochet dolls, dream catchers and personalised gifts, fully customised for every occasion.",
      },
      { property: "og:title", content: "About Neeru's Studio" },
      {
        property: "og:description",
        content: "A small home studio making handmade, fully customised gifts.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
        <div>
          <p className="text-xs tracking-[0.24em] text-gold uppercase">About us</p>
          <h1 className="mt-3 font-display text-4xl text-primary md:text-5xl">
            A small home studio with very big feelings
          </h1>
          <p className="mt-6 text-muted-foreground">
            Neeru's Studio began as a quiet hobby at a dining table in Bangalore —
            a few pipe cleaners, some yarn and a lot of patience. Within three
            weeks of opening, thirteen bouquet orders were handcrafted and
            delivered, and the repeat orders haven't stopped since.
          </p>
          <p className="mt-4 text-muted-foreground">
            Everything is made by hand, one piece at a time: bouquets, crochet
            dolls, dream catchers, rakhis, fridge magnets, lamps, name boards,
            varmala and more. Nothing is mass produced, and nothing is ever quite
            the same twice.
          </p>
          <p className="mt-6 font-script text-3xl text-primary">
            Handmade with love, crafted just for you.
          </p>
        </div>
        <img
          src={poster.url}
          alt="Neeru's Studio handmade sunflower arrangement in progress"
          loading="lazy"
          className="w-full rounded-[2rem] border border-gold/50 shadow-[var(--shadow-soft)]"
        />
      </section>

      <StatsSection />
      <ProcessSection />

      <div className="mx-auto max-w-6xl px-5">
        <InstagramNote />
      </div>
    </div>
  );
}
