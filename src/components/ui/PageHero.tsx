import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Photo } from "./Photo";
import { T } from "./Text";

export type Crumb = { label: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[0.8rem] text-ivory/65">
        {items.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-ivory/90">{c.label}</span>
            ) : (
              <Link href={c.href} className="hover:text-ivory">{c.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow, title, lede, photo, crumbs, compact = false, children,
}: { eyebrow?: string; title: string; lede?: string; photo?: string; crumbs: Crumb[]; compact?: boolean; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-deep text-ivory">
      {photo && <Photo label={photo} className="absolute inset-0 -z-10 opacity-60" caption={false} priority />}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-deep via-brand-deep/85 to-brand-deep/30" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-deep/80 to-transparent" />
      <div className={`container ${compact ? "py-14 md:py-20" : "py-16 md:py-28"}`}>
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 max-w-3xl md:mt-14">
          {eyebrow && <p className="eyebrow eyebrow-light"><T>{eyebrow}</T></p>}
          <h1 className="mt-5 text-display-lg font-light !text-ivory text-balance"><T>{title}</T></h1>
          {lede && <p className="mt-6 max-w-2xl text-lede text-ivory/75 text-pretty"><T>{lede}</T></p>}
          {children}
        </div>
      </div>
    </section>
  );
}
