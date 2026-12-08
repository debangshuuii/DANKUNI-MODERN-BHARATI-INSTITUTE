import Image from "next/image";
import { Camera } from "lucide-react";
import type { IconName } from "@/content/types";
import { Icon } from "./Icon";
import { photos } from "@/config/photos";

/**
 * Photography slot.
 * - With `src`: renders an optimised, lazy-loaded next/image.
 * - Without `src`: renders an art-directed placeholder that names the photograph required,
 *   so the layout is complete (no broken images) and editors know exactly what to supply.
 *   Drop real photographs into /public/images and pass their path, or upload via the CMS.
 */

const keywordIcons: [RegExp, IconName][] = [
  [/librar|read|book|magazine|prospectus|publication/i, "library"],
  [/lab|experiment|science|chemistry|physics|biology/i, "flask"],
  [/computer|coding|robot|digital|laptop|phone/i, "cpu"],
  [/auditorium|stage|perform|drama|function|annual/i, "theater"],
  [/sport|football|cricket|basketball|athlet|field|track|trophy|medal/i, "trophy"],
  [/\bart\b|paint|craft/i, "palette"],
  [/music|choir|orchestra|band|song/i, "music"],
  [/dance/i, "sparkles"],
  [/yoga|nature|garden|tree|green|play/i, "tree"],
  [/bus|transport/i, "bus"],
  [/medical|nurse|counsel/i, "heart"],
  [/canteen|lunch|food/i, "utensils"],
  [/security|safety|gate/i, "shield"],
  [/principal|portrait|teacher|faculty|leadership|alumni|family|parent/i, "users"],
  [/trip|tour|museum|heritage|excursion/i, "map"],
  [/building|campus|courtyard|aerial|archival|block|entrance/i, "building"],
  [/class|lesson|student|board|desk/i, "book"],
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function Pattern({ variant, id }: { variant: number; id: string }) {
  const stroke = "rgb(var(--accent) / 0.22)";
  const strokeFaint = "rgb(var(--ivory) / 0.07)";
  switch (variant) {
    case 0: // colonnade arches
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" viewBox="0 0 400 300" aria-hidden="true">
          <defs>
            <pattern id={id} width="56" height="300" patternUnits="userSpaceOnUse">
              <path d="M6 300 V150 A22 22 0 0 1 50 150 V300" fill="none" stroke={stroke} strokeWidth="0.8" />
              <path d="M12 300 V152 A16 16 0 0 1 44 152 V300" fill="none" stroke={strokeFaint} strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill={`url(#${id})`} />
          <path d="M0 128 H400" stroke={stroke} strokeWidth="0.6" />
        </svg>
      );
    case 1: // perspective grid
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300" aria-hidden="true">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v${i}`} x1={200} y1={110} x2={-200 + i * 66} y2={300} stroke={i % 3 === 0 ? stroke : strokeFaint} strokeWidth="0.6" />
          ))}
          {Array.from({ length: 7 }).map((_, i) => {
            const y = 110 + Math.pow(i + 1, 1.7) * 8;
            return <line key={`h${i}`} x1={0} y1={y} x2={400} y2={y} stroke={strokeFaint} strokeWidth="0.6" />;
          })}
          <line x1="0" y1="110" x2="400" y2="110" stroke={stroke} strokeWidth="0.6" />
        </svg>
      );
    case 2: // concentric
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, i) => (
            <circle key={i} cx="310" cy="70" r={24 + i * 26} fill="none" stroke={i % 2 ? strokeFaint : stroke} strokeWidth="0.6" />
          ))}
        </svg>
      );
    default: // fine diagonals with frame
      return (
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300" aria-hidden="true">
          <defs>
            <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <line x1="0" y1="0" x2="0" y2="14" stroke={strokeFaint} strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill={`url(#${id})`} />
          <rect x="28" y="28" width="344" height="244" fill="none" stroke={stroke} strokeWidth="0.6" />
        </svg>
      );
  }
}

const gradients = [
  "linear-gradient(155deg, rgb(var(--brand-soft)) 0%, rgb(var(--brand)) 45%, rgb(var(--brand-deep)) 100%)",
  "linear-gradient(200deg, rgb(var(--brand)) 0%, rgb(var(--brand-deep)) 70%)",
  "radial-gradient(120% 90% at 80% 10%, rgb(var(--brand-soft)) 0%, rgb(var(--brand)) 40%, rgb(var(--brand-deep)) 100%)",
  "linear-gradient(120deg, rgb(var(--brand-deep)) 0%, rgb(var(--brand)) 60%, rgb(var(--brand-soft)) 100%)",
];

export function Photo({
  label, src, alt, className = "", sizes = "100vw", priority = false, caption = true, icon, imgClassName = "",
}: {
  label: string;
  src?: string | null;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  caption?: boolean;
  icon?: IconName;
  imgClassName?: string;
}) {
  const resolved = src ?? photos[label] ?? null;
  const pos = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
  if (resolved) {
    return (
      <div className={`${pos} overflow-hidden bg-brand-deep ${className}`}>
        <Image src={resolved} alt={alt ?? label} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
      </div>
    );
  }
  const h = hash(label);
  const variant = h % 4;
  const chosen = icon ?? keywordIcons.find(([re]) => re.test(label))?.[1] ?? "building";
  return (
    <div
      className={`grain ${pos} isolate overflow-hidden ${className}`}
      style={{ background: gradients[(h >> 3) % gradients.length] }}
      role="img"
      aria-label={`Photograph placeholder: ${label}`}
    >
      <Pattern variant={variant} id={`p${h}`} />
      <div aria-hidden="true" className="absolute -bottom-1/4 -left-1/4 h-3/4 w-3/4 rounded-full bg-accent/10 blur-3xl" />
      <div className={`absolute inset-0 flex items-center justify-center ${imgClassName}`}>
        <Icon name={chosen} className="h-[22%] max-h-28 min-h-8 w-auto text-ivory/[0.13]" strokeWidth={0.75} />
      </div>
      {caption && (
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-brand-deep/70 to-transparent px-4 pb-3 pt-10 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-ivory/70">
          <Camera className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
          <span className="truncate">Photograph · {label}</span>
        </div>
      )}
    </div>
  );
}
