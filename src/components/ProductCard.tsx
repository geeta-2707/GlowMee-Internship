import { motion } from "motion/react";
import { formatPrice, type Product } from "@/data/products";
import { findCategory } from "@/data/categories";

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/40 bg-card shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-soft)]"
    >
      <div className="relative aspect-4/5 overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-primary/90 px-3 py-1 text-[10px] tracking-[0.16em] text-primary-foreground uppercase">
          {findCategory(product.category)?.name ?? product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl leading-snug text-primary">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{product.tagline}</p>

        {/* Price row: aligned to the bottom of every card, same baseline across the grid */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <span className="font-display text-2xl leading-none font-semibold text-primary tabular-nums">
            {formatPrice(product.price)}
          </span>
          <a
            href="https://instagram.com/neerus.studio"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-primary px-4 py-2 text-xs tracking-[0.14em] text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Order
          </a>
        </div>
      </div>
    </motion.article>
  );
}