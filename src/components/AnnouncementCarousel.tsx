import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarHeart, Instagram, PartyPopper } from "lucide-react";

const slides = [
  {
    icon: PartyPopper,
    kicker: "This Sunday",
    title: "We're setting up a stall at Bren Zahara Apartments",
    copy: "Come see the bouquets, dolls and dream catchers in person — and catch up with us over chai.",
  },
  {
    icon: Instagram,
    kicker: "Ordering",
    title: "Orders are on Instagram, for now",
    copy: "Message @neerus.studio with your idea, occasion and colours. Website ordering is coming soon.",
  },
  {
    icon: CalendarHeart,
    kicker: "Every occasion",
    title: "Fully customised for birthdays, weddings & more",
    copy: "Return gifts, bulk orders, haldi sets, varmala and personalised name boards — all handmade.",
  },
];

export function AnnouncementCarousel() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), 10000);
    return () => clearInterval(id);
  }, []);

  const s = slides[i]!;
  const Icon = s.icon;

  return (
    <section className="mx-auto max-w-6xl px-5 pt-8">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-gold/50 bg-[image:var(--gradient-cream)] px-6 py-8 shadow-[var(--shadow-card)] sm:px-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <Icon size={18} />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] tracking-[0.24em] text-gold uppercase">
                {s.kicker}
              </p>
              <h2 className="mt-1 font-display text-2xl text-primary md:text-3xl">
                {s.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{s.copy}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Announcement ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === i ? "w-8 bg-primary" : "w-3 bg-primary/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
