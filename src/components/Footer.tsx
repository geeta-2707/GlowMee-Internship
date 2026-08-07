import { Link } from "@tanstack/react-router";
import {
  Gift,
  Globe,
  HandHeart,
  Instagram,
  Mail,
  Palette,
  Phone,
  Truck,
  Users,
} from "lucide-react";
import { Logo } from "./Logo";
import { categoryGroups } from "@/data/categories";

const promises = [
  { icon: Gift, t: "Customised", c: "As per your ideas" },
  { icon: Palette, t: "Any theme", c: "Any occasion" },
  { icon: HandHeart, t: "Handmade", c: "With love" },
  { icon: Users, t: "Perfect for", c: "Gifting" },
  { icon: Truck, t: "Free shipping", c: "Within Bangalore" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/40 bg-secondary/60">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {promises.map(({ icon: Icon, t, c }) => (
            <li key={t} className="flex flex-col items-center gap-2 text-center">
              <Icon size={22} className="text-gold" />
              <span className="text-xs tracking-[0.14em] text-primary uppercase">
                {t}
              </span>
              <span className="text-xs text-muted-foreground">{c}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 border-t border-gold/30 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={38} />
            <span className="font-display text-lg tracking-[0.14em] text-primary uppercase">
              Neeru's Studio
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Everything is fully customised and handmade to order — we create for
            every occasion: birthdays, weddings, haldi, baby showers,
            housewarmings, farewells and return gifts. Bulk orders welcome.
          </p>
          <p className="mt-4 font-script text-2xl text-primary">
            Handmade with love, crafted just for you.
          </p>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.2em] text-primary uppercase">
            What we create
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {categoryGroups.map((g) => (
              <li key={g.slug}>
                <Link
                  to="/collections/$group"
                  params={{ group: g.slug }}
                  className="hover:text-primary"
                >
                  {g.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/collections" className="hover:text-primary">
                …and much more
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.2em] text-primary uppercase">
            Say hello
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-gold" /> 8088136819
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-gold" /> hello@neerusstudio.com
            </li>
            <li className="flex items-start gap-2">
              <Globe size={15} className="mt-0.5 text-gold" />
              <span>
                neerusstudio.com
                <span className="block text-xs">(Website orders coming soon)</span>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Instagram size={15} className="mt-0.5 text-gold" />
              <a
                href="https://instagram.com/neerus.studio"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary"
              >
                @neerus.studio
                <span className="block text-xs">(Orders via Instagram)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="border-t border-gold/30 py-5 text-center text-xs tracking-[0.18em] text-muted-foreground uppercase">
        Support small · Shop handmade · Spread happiness
      </p>
    </footer>
  );
}
