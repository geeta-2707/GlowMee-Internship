import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { findCategory, findGroupOfCategory } from "@/data/categories";
import { productsByCategory } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { InstagramNote } from "@/components/InstagramNote";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = findCategory(params.slug);
    if (!category) throw notFound();
    return { category, group: findGroupOfCategory(params.slug) ?? null };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Category not found | Neeru's Studio" }, { name: "robots", content: "noindex" }],
      };
    }
    const { category } = loaderData;
    return {
      meta: [
        { title: `${category.name} — Handmade & Customised | Neeru's Studio` },
        { name: "description", content: `${category.name}: ${category.blurb} Handmade to order by Neeru's Studio, Bangalore.` },
        { property: "og:title", content: `${category.name} | Neeru's Studio` },
        { property: "og:description", content: category.blurb },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category, group } = Route.useLoaderData();
  const items = productsByCategory(category.slug);

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      {group && (
        <Link
          to="/collections/$group"
          params={{ group: group.slug }}
          className="text-xs tracking-[0.2em] text-gold uppercase"
        >
          {group.name}
        </Link>
      )}
      <h1 className="mt-3 font-display text-4xl text-primary md:text-5xl">
        {category.name}
      </h1>
      <p className="mt-3 max-w-xl text-muted-foreground">{category.blurb}</p>

      {items.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[1.75rem] border border-gold/40 bg-card p-8 shadow-[var(--shadow-card)]">
          <h2 className="font-display text-2xl text-primary">
            Made to order, just for you
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            We craft {category.name.toLowerCase()} on request in any theme,
            colour or size. Message us on Instagram with your idea and occasion —
            we'll send photos of similar work and pricing.
          </p>
        </div>
      )}

      <InstagramNote />
    </div>
  );
}
