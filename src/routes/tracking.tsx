import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Circle, Search } from "lucide-react";

export const Route = createFileRoute("/tracking")({
  head: () => ({
    meta: [
      { title: "Track Your Order | Neeru's Studio" },
      {
        name: "description",
        content:
          "Enter your Neeru's Studio order ID to see crafting, packing and delivery progress for your handmade bouquet.",
      },
      { property: "og:title", content: "Track Your Order | Neeru's Studio" },
      {
        property: "og:description",
        content: "Follow your handmade bouquet from crafting to doorstep.",
      },
    ],
  }),
  component: TrackingPage,
});

const steps = ["Order received", "Crafting by hand", "Wrapped & packed", "Out for delivery", "Delivered"];

type Order = {
  id: string;
  item: string;
  placed: string;
  eta: string;
  stage: number;
};

const orders: Order[] = [
  { id: "NS-1042", item: "Lilac Lily Bouquet with Fairy Lights", placed: "2 Aug 2026", eta: "8 Aug 2026", stage: 1 },
  { id: "NS-1038", item: "Sunflower & Daisy Vintage Bouquet", placed: "29 Jul 2026", eta: "5 Aug 2026", stage: 3 },
  { id: "NS-1027", item: "Lavender Keepsake Card", placed: "21 Jul 2026", eta: "26 Jul 2026", stage: 4 },
];

function TrackingPage() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Order | null | undefined>(undefined);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const found = orders.find(
      (o) => o.id.toLowerCase() === query.trim().toLowerCase(),
    );
    setResult(found ?? null);
  };

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs tracking-[0.24em] text-gold uppercase">Tracking</p>
      <h1 className="mt-3 font-display text-4xl text-primary md:text-5xl">
        Where is my bouquet?
      </h1>
      <p className="mt-3 text-muted-foreground">
        Enter the order ID from your confirmation message. Try{" "}
        <span className="text-primary">NS-1042</span>,{" "}
        <span className="text-primary">NS-1038</span> or{" "}
        <span className="text-primary">NS-1027</span>.
      </p>

      <form
        onSubmit={search}
        className="mt-8 grid grid-cols-[minmax(0,1fr)_auto] gap-3"
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Order ID (e.g. NS-1042)"
          className="min-w-0 rounded-full border border-gold/50 bg-card px-5 py-3 text-sm outline-none focus:border-primary"
        />
        <button className="flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs tracking-[0.18em] text-primary-foreground uppercase">
          <Search size={15} /> Track
        </button>
      </form>

      {result === null && (
        <p className="mt-8 rounded-2xl border border-gold/40 bg-secondary/60 p-6 text-sm text-muted-foreground">
          No order found with that ID. Please check your confirmation message or
          message us on Instagram.
        </p>
      )}

      {result && (
        <section className="mt-8 rounded-2xl border border-gold/40 bg-card p-6 shadow-[var(--shadow-card)]">
          <div className="grid gap-1 sm:flex sm:items-end sm:justify-between">
            <div className="min-w-0">
              <h2 className="font-display text-2xl text-primary">{result.item}</h2>
              <p className="text-sm text-muted-foreground">
                Order {result.id} · placed {result.placed}
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Expected {result.eta}
            </p>
          </div>

          <ol className="mt-8 space-y-5">
            {steps.map((s, i) => {
              const done = i <= result.stage;
              return (
                <li key={s} className="flex items-center gap-4">
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${
                      done
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-gold/50 text-muted-foreground"
                    }`}
                  >
                    {done ? <Check size={15} /> : <Circle size={9} />}
                  </span>
                  <span
                    className={`text-sm ${done ? "text-primary" : "text-muted-foreground"}`}
                  >
                    {s}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}