import { useId } from "react";

/** Original mark: an abstract figure in stride formed by two flowing ribbons (green = energy, blue = recovery). */
export function LogoMark({ className = "h-10 w-10", mono = false }: { className?: string; mono?: boolean }) {
  const id = useId().replace(/:/g, "");
  const g1 = mono ? "currentColor" : `url(#a${id})`, g2 = mono ? "currentColor" : `url(#b${id})`;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      {!mono && (
        <defs>
          <linearGradient id={`a${id}`} x1="8" y1="56" x2="56" y2="8" gradientUnits="userSpaceOnUse"><stop stopColor="#258C38" /><stop offset="1" stopColor="#70BF44" /></linearGradient>
          <linearGradient id={`b${id}`} x1="4" y1="40" x2="60" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#092B50" /><stop offset="1" stopColor="#128EAD" /></linearGradient>
        </defs>
      )}
      <circle cx="40" cy="11" r="6.5" fill={g1} />
      {/* torso + lead leg */}
      <path d="M36 20c-6 4-9 11-8 18l-9 15c-1 2 1 4 3 3l11-12c3-3 4-7 4-11l7 5 1 12c0 2 3 3 4 1l2-15c0-2-1-4-3-5l-7-6 4-6c5 3 10 3 14 0 2-1 1-4-1-4-4 1-8 0-11-3l-3-2c-3-1-6-1-8 1z" fill={g1} />
      {/* motion ribbon */}
      <path d="M2 46c12-9 28-11 42-6 6 2 12 2 18-1-6 6-14 8-22 6-12-3-24-3-38 1z" fill={g2} opacity={mono ? 0.6 : 1} />
    </svg>
  );
}

export function Logo({ className = "", light = false, compact = false, logoUrl }: { className?: string; light?: boolean; compact?: boolean; logoUrl?: string }) {
  if (logoUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logoUrl} alt="Go Active Physiotherapy" className={`h-11 w-auto ${className}`} />;
  }
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={compact ? "h-9 w-9" : "h-11 w-11"} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.15rem] font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>Go Active</span>
        <span className={`font-display text-[0.8rem] font-semibold tracking-[0.12em] uppercase ${light ? "text-brand-bright" : "text-brand"}`}>Physiotherapy</span>
      </span>
    </span>
  );
}
