import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Handmade Pipe Cleaner Bouquets | Neeru's Studio" },
      {
        name: "description",
        content:
          "Browse handcrafted pipe-cleaner bouquets, keepsake cards and blossom pen sets. Everlasting flowers made by hand, with prices listed.",
      },
      { property: "og:title", content: "Shop Handmade Bouquets | Neeru's Studio" },
      {
        property: "og:description",
        content:
          "Everlasting handmade flowers — bouquets, keepsakes and gifts, crafted to last forever.",
      },
    ],
  }),
  component: ShopPage,
});

const filters = [
  "All",
  "Bouquets",
  "Keepsakes",
  "Festive",
  "Crochet",
  "Gifts",
] as const;

function ShopPage() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const shown = useMemo(
    () =>
      active === "All" ? products : products.filter((p) => p.category === active),
    [active],
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs tracking-[0.24em] text-gold uppercase">The Shop</p>
      <h1 className="mt-3 font-display text-4xl text-primary md:text-5xl">
        Flowers that never fade
      </h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Every piece is twisted, shaped and wrapped by hand. Prices include
        wrapping and a handwritten note.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`rounded-full border px-4 py-2 text-xs tracking-[0.16em] uppercase transition-colors ${
              active === f
                ? "border-primary bg-primary text-primary-foreground"
                : "border-gold/50 text-muted-foreground hover:text-primary"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}