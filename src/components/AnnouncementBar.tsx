import { Sparkles } from "lucide-react";

const notes = [
  "Website orders launching soon — order on Instagram @neerus.studio",
  "Fully customised handmade gifts for every occasion",
  "Free shipping within Bangalore",
  "Stall this Sunday at Bren Zahara Apartments — come say hi!",
];

export function AnnouncementBar() {
  const row = [...notes, ...notes];
  return (
    <div className="overflow-hidden bg-primary py-1.5 text-primary-foreground">
      <div className="marquee-track">
        {row.map((n, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-2 px-6 text-[11px] tracking-[0.18em] whitespace-nowrap uppercase"
          >
            <Sparkles size={11} className="text-gold-soft" />
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}
