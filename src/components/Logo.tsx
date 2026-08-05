import logo from "@/assets/neerus-logo.asset.json";

export function Logo({ size = 44 }: { size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center overflow-hidden rounded-full bg-card p-[2px] shadow-[var(--shadow-card)] ring-1 ring-gold/60"
      style={{ width: size, height: size }}
    >
      <img
        src={logo.url}
        alt="Neeru's Studio logo"
        width={size}
        height={size}
        className="h-full w-full rounded-full object-cover"
      />
    </span>
  );
}