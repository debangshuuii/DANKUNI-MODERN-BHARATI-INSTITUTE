import Image from "next/image";
import { school } from "@/config/school";

/** School logo. Uses the configured logo file, or a refined generated monogram crest until one is supplied. */
export function Crest({ className = "h-14 w-14", light = false }: { className?: string; light?: boolean }) {
  if (school.brand.logo) {
    return (
      <span className={`relative block ${className}`}>
        <Image src={school.brand.logo} alt={`${school.name} logo`} fill sizes="80px" className="object-contain" priority />
      </span>
    );
  }
  const fg = light ? "rgb(var(--ivory))" : "rgb(var(--brand))";
  return (
    <svg viewBox="0 0 48 56" className={className} role="img" aria-label={`${school.name} crest`}>
      <path d="M24 2 L45 9 V27 C45 41 35 50 24 54 C13 50 3 41 3 27 V9 Z" fill="none" stroke={fg} strokeWidth="1.6" />
      <path d="M24 6.5 L41 12 V27 C41 38.5 33 46 24 49.5 C15 46 7 38.5 7 27 V12 Z" fill={light ? "rgb(var(--ivory) / 0.06)" : "rgb(var(--brand) / 0.05)"} stroke="rgb(var(--accent))" strokeWidth="0.8" />
      <text x="24" y="34" textAnchor="middle" fontFamily="Fraunces Variable, Georgia, serif" fontSize="19" fontWeight="500" fill={fg}>
        {school.brand.monogram}
      </text>
      <path d="M14 40.5 H34" stroke="rgb(var(--accent))" strokeWidth="0.8" />
    </svg>
  );
}
