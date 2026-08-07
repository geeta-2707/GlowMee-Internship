import { createFileRoute } from "@tanstack/react-router";
import { Globe, Instagram, Mail, MapPin, Phone, Truck } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Neeru's Studio — Orders via Instagram" },
      {
        name: "description",
        content:
          "Message Neeru's Studio on Instagram @neerus.studio or call 8088136819 for customised handmade gifts. Free shipping within Bangalore.",
      },
      { property: "og:title", content: "Contact Neeru's Studio" },
      {
        property: "og:description",
        content: "Orders via Instagram currently — website orders coming soon.",
      },
    ],
  }),
  component: ContactPage,
});

const details = [
  { icon: Phone, label: "Call or WhatsApp", value: "8088136819" },
  { icon: Mail, label: "Email", value: "hello@neerusstudio.com" },
  { icon: Instagram, label: "Instagram (orders)", value: "@neerus.studio" },
  { icon: Globe, label: "Website", value: "neerusstudio.com — orders coming soon" },
  { icon: MapPin, label: "Based in", value: "Bangalore, India" },
  { icon: Truck, label: "Shipping", value: "Free within Bangalore" },
];

function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs tracking-[0.24em] text-gold uppercase">Say hello</p>
      <h1 className="mt-3 font-display text-4xl text-primary md:text-5xl">
        Tell us what you'd love, and we'll make it
      </h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Every order is fully customised — birthdays, weddings, haldi, baby
        showers, housewarmings, farewells, return gifts and bulk orders.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {details.map(({ icon: Icon, label, value }) => (
          <li
            key={label}
            className="flex items-start gap-4 rounded-2xl border border-gold/40 bg-card p-5 shadow-[var(--shadow-card)]"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary text-primary">
              <Icon size={18} />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
                {label}
              </span>
              <span className="block text-sm text-primary">{value}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-12 rounded-[1.75rem] border border-gold/50 bg-[image:var(--gradient-cream)] p-8 text-center shadow-[var(--shadow-card)]">
        <h2 className="font-display text-3xl text-primary">
          Coming up: stall at Bren Zahara Apartments
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
          We're setting up this Sunday — come see the bouquets, dolls and decor
          in person and pick up something handmade.
        </p>
        <a
          href="https://instagram.com/neerus.studio"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-xs tracking-[0.18em] text-primary-foreground uppercase"
        >
          <Instagram size={14} /> Message us
        </a>
      </div>
    </div>
  );
}
