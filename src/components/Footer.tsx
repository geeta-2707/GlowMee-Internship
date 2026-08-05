import { Link } from "@tanstack/react-router";
import { Instagram, Mail, Phone } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/40 bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={38} />
            <span className="font-display text-lg tracking-[0.14em] text-primary uppercase">
              Neeru's Studio
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Handcrafted pipe-cleaner flowers made to stay beautiful forever.
            Small pieces, made with love, created to last.
          </p>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.2em] text-primary uppercase">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/shop" className="hover:text-primary">
                Shop bouquets
              </Link>
            </li>
            <li>
              <Link to="/customise" className="hover:text-primary">
                Customise your own
              </Link>
            </li>
            <li>
              <Link to="/tracking" className="hover:text-primary">
                Track your order
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.2em] text-primary uppercase">
            Say hello
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Instagram size={15} className="text-gold" /> @neerus.studio
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-gold" /> hello@neerusstudio.in
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-gold" /> +91 98765 43210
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