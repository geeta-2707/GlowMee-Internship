export function SectionHeading({
  eyebrow,
  title,
  copy,
  center = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs tracking-[0.24em] text-gold uppercase">{eyebrow}</p>
      <h2 className="mt-2 font-display text-4xl text-primary">{title}</h2>
      {copy && <p className="mt-4 text-muted-foreground">{copy}</p>}
    </div>
  );
}