export function Logo({ size = 44 }: { size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full bg-primary p-[3px] shadow-[var(--shadow-card)] ring-1 ring-gold/60"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg viewBox="0 0 48 48" className="h-full w-full">
        <circle cx="24" cy="24" r="23" fill="var(--primary)" />
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="0.9"
        />
        <g fill="var(--gold)">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse
              key={a}
              cx="24"
              cy="15.5"
              rx="3.4"
              ry="7"
              transform={`rotate(${a} 24 24)`}
            />
          ))}
        </g>
        <circle cx="24" cy="24" r="3.3" fill="var(--primary-foreground)" />
        <path
          d="M24 31.5V40"
          stroke="var(--gold)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}