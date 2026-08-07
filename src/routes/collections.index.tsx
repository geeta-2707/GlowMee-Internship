import { createFileRoute } from "@tanstack/react-router";
import { CollectionsSection } from "@/components/CollectionsSection";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "Collections — Handmade Bouquets, Dolls & Decor | Neeru's Studio" },
      {
        name: "description",
        content:
          "Browse every Neeru's Studio collection: bouquets, crochet dolls, dream catchers, accessories, rakhi, magnets, lamps, name boards and pooja pieces.",
      },
      { property: "og:title", content: "Collections | Neeru's Studio" },
      {
        property: "og:description",
        content: "Handmade, fully customised gifts for every occasion.",
      },
    ],
  }),
  component: () => (
    <div className="pt-6">
      <CollectionsSection />
    </div>
  ),
});
