import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { formatPrice } from "@/data/products";

export const Route = createFileRoute("/customise")({
  head: () => ({
    meta: [
      { title: "Customise Your Bouquet | Neeru's Studio" },
      {
        name: "description",
        content:
          "Design your own handmade pipe-cleaner bouquet — choose flowers, colours, wrap and add-ons, and get an instant estimate.",
      },
      { property: "og:title", content: "Customise Your Bouquet | Neeru's Studio" },
      {
        property: "og:description",
        content:
          "Pick your blooms, palette and wrap. We craft it by hand and send you a tracking ID.",
      },
    ],
  }),
  component: CustomisePage,
});

const blooms: { id: string; label: string; price: number }[] = [
  { id: "lily", label: "Lilies", price: 160 },
  { id: "sunflower", label: "Sunflowers", price: 140 },
  { id: "tulip", label: "Tulips", price: 120 },
  { id: "lavender", label: "Lavender sprigs", price: 90 },
  { id: "daisy", label: "Mini daisies", price: 70 },
];

const palettes: string[] = ["Lilac & Ivory", "Sunlit Yellow", "Blush Pink", "Deep Rose"];
const wraps: { id: string; label: string; price: number }[] = [
  { id: "korean", label: "Korean pastel wrap", price: 150 },
  { id: "news", label: "Vintage newsprint", price: 120 },
  { id: "kraft", label: "Kraft & twine", price: 80 },
];
const extras = [
  { id: "lights", label: "Fairy lights", price: 180 },
  { id: "pearls", label: "Pearl trim", price: 90 },
  { id: "note", label: "Calligraphy note", price: 60 },
];

function CustomisePage() {
  const [count, setCount] = useState(6);
  const [bloom, setBloom] = useState(blooms[0]!);
  const [palette, setPalette] = useState(palettes[0]!);
  const [wrap, setWrap] = useState(wraps[0]!);
  const [addOns, setAddOns] = useState<string[]>(["note"]);

  const extrasTotal = extras
    .filter((e) => addOns.includes(e.id))
    .reduce((s, e) => s + e.price, 0);
  const total = 250 + count * bloom.price + wrap.price + extrasTotal;

  const toggle = (id: string) =>
    setAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const id = `NS-${Math.floor(1000 + Math.random() * 9000)}`;
    toast.success(`Request received — your tracking ID is ${id}`, {
      description: "Save this ID to follow your order on the Track Order page.",
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs tracking-[0.24em] text-gold uppercase">
        Make it yours
      </p>
      <h1 className="mt-3 font-display text-4xl text-primary md:text-5xl">
        Customise your bouquet
      </h1>

      <form
        onSubmit={submit}
        className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]"
      >
        <div className="space-y-8 rounded-2xl border border-gold/40 bg-card p-6 shadow-[var(--shadow-card)]">
          <Field label="Choose your bloom">
            <div className="flex flex-wrap gap-2">
              {blooms.map((b) => (
                <Chip
                  key={b.id}
                  active={bloom.id === b.id}
                  onClick={() => setBloom(b)}
                >
                  {b.label} · {formatPrice(b.price)}
                </Chip>
              ))}
            </div>
          </Field>

          <Field label={`Number of stems — ${count}`}>
            <input
              type="range"
              min={3}
              max={18}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full accent-[var(--primary)]"
            />
          </Field>

          <Field label="Colour palette">
            <div className="flex flex-wrap gap-2">
              {palettes.map((p) => (
                <Chip key={p} active={palette === p} onClick={() => setPalette(p)}>
                  {p}
                </Chip>
              ))}
            </div>
          </Field>

          <Field label="Wrapping">
            <div className="flex flex-wrap gap-2">
              {wraps.map((w) => (
                <Chip key={w.id} active={wrap.id === w.id} onClick={() => setWrap(w)}>
                  {w.label} · {formatPrice(w.price)}
                </Chip>
              ))}
            </div>
          </Field>

          <Field label="Add-ons">
            <div className="flex flex-wrap gap-2">
              {extras.map((e) => (
                <Chip
                  key={e.id}
                  active={addOns.includes(e.id)}
                  onClick={() => toggle(e.id)}
                >
                  {e.label} · {formatPrice(e.price)}
                </Chip>
              ))}
            </div>
          </Field>
        </div>

        <aside className="h-fit space-y-5 rounded-2xl border border-gold/40 bg-secondary/60 p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24">
          <h2 className="font-display text-2xl text-primary">Your bouquet</h2>
          <dl className="space-y-2 text-sm text-muted-foreground">
            <Row k="Bloom" v={`${count} × ${bloom.label}`} />
            <Row k="Palette" v={palette} />
            <Row k="Wrap" v={wrap.label} />
            <Row
              k="Add-ons"
              v={
                addOns.length
                  ? extras
                      .filter((e) => addOns.includes(e.id))
                      .map((e) => e.label)
                      .join(", ")
                  : "None"
              }
            />
          </dl>
          <div className="gold-rule" />
          <div className="flex items-end justify-between">
            <span className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
              Estimate
            </span>
            <span className="font-display text-3xl leading-none font-semibold text-primary tabular-nums">
              {formatPrice(total)}
            </span>
          </div>

          <input
            required
            placeholder="Your name"
            className="w-full rounded-xl border border-gold/50 bg-card px-4 py-3 text-sm outline-none focus:border-primary"
          />
          <input
            required
            placeholder="WhatsApp number"
            className="w-full rounded-xl border border-gold/50 bg-card px-4 py-3 text-sm outline-none focus:border-primary"
          />
          <button className="w-full rounded-full bg-primary py-3 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90">
            Request this bouquet
          </button>
        </aside>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 text-xs tracking-[0.2em] text-primary uppercase">
        {label}
      </h2>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-xs tracking-wide transition-colors ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-gold/50 text-muted-foreground hover:text-primary"
      }`}
    >
      {children}
    </button>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{k}</dt>
      <dd className="text-right text-primary">{v}</dd>
    </div>
  );
}