import { Link } from "@tanstack/react-router";
import { Cake, GraduationCap, Heart, HeartHandshake, PartyPopper, Sparkle } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const occasions = [
  { icon: Heart, label: "Anniversaries", copy: "Everlasting, like the promise." },
  { icon: Cake, label: "Birthdays", copy: "Blooms with a name on the note." },
  { icon: GraduationCap, label: "Graduations", copy: "Congratulate in gold." },
  { icon: HeartHandshake, label: "Thank you", copy: "Small, warm, sincere." },
  { icon: PartyPopper, label: "Housewarming", copy: "Décor that never wilts." },
  { icon: Sparkle, label: "Just because", copy: "The best reason of all." },
];

export function OccasionsSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        center
        eyebrow="Shop by occasion"
        title="A bloom for every moment"
        copy="Tell us the occasion and we'll shape the palette, wrap and note to match."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {occasions.map(({ icon: Icon, label, copy }) => (
          <Link
            key={label}
            to="/collections"
            className="group flex items-center gap-4 rounded-2xl border border-gold/40 bg-card p-5 transition-shadow hover:shadow-[var(--shadow-card)]"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon size={18} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm tracking-[0.14em] text-primary uppercase">
                {label}
              </span>
              <span className="block text-sm text-muted-foreground">{copy}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}