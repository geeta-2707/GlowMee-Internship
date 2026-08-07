import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { findGroup } from "@/data/categories";
import { productsByCategory } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { InstagramNote } from "@/components/InstagramNote";

export const Route = createFileRoute("/collections/$group")({
  loader: ({ params }) => {
    const group = findGroup(params.group);
    if (!group) throw notFound();
    return { group };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Collection not found | Neeru's Studio" }, { name: "robots", content: "noindex" }],
      };
    }
    const { group } = loaderData;
    return {
      meta: [
        { title: `${group.name} — Handmade to Order | Neeru's Studio` },
        { name: "description", content: group.blurb },
        { property: "og:title", content: `${group.name} | Neeru's Studio` },
        { property: "og:description", content: group.blurb },
      ],
    };
  },
  component: GroupPage,
});

function GroupPage() {
  const { group } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-xs tracking-[0.24em] text-gold uppercase">Collection</p>
      <h1 className="mt-3 font-display text-4xl text-primary md:text-5xl">
        {group.name}
      </h1>
      <p className="mt-3 max-w-xl text-muted-foreground">{group.blurb}</p>

      <div className="mt-10 space-y-14">
        {group.items.map((c: (typeof group.items)[number]) => {
          const items = productsByCategory(c.slug);
          return (
            <section key={c.slug}>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl text-primary">{c.name}</h2>
                  <p className="text-sm text-muted-foreground">{c.blurb}</p>
                </div>
                <Link
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className="text-xs tracking-[0.18em] text-primary uppercase underline decoration-gold decoration-1 underline-offset-8"
                >
                  View all
                </Link>
              </div>
              {items.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <p className="mt-4 rounded-2xl border border-gold/40 bg-card p-5 text-sm text-muted-foreground">
                  Made fresh to order — message us on Instagram with your idea,
                  colours and occasion and we'll share photos and pricing.
                </p>
              )}
            </section>
          );
        })}
      </div>

      <InstagramNote />
    </div>
  );
}
