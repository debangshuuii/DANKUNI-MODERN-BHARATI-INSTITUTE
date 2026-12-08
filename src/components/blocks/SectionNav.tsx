"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Section } from "@/content/types";

export function SectionNav({ section }: { section: Pick<Section, "slug" | "title"> & { pages: { slug: string; title: string; navTitle?: string }[] } }) {
  const pathname = usePathname();
  const links = [{ href: `/${section.slug}`, label: "Overview" }, ...section.pages.map((p) => ({ href: `/${section.slug}/${p.slug}`, label: p.navTitle ?? p.title }))];
  return (
    <nav aria-label={`${section.title} pages`} className="lg:sticky lg:top-24">
      <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">{section.title}</p>
      <ul className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:block lg:space-y-0.5 lg:overflow-visible lg:border-l lg:border-line lg:px-0">
        {links.map((l) => {
          const active = pathname === l.href || pathname.startsWith(l.href + "/") && l.href !== `/${section.slug}`;
          return (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className={`block whitespace-nowrap border px-3.5 py-2 text-sm transition-colors lg:-ml-px lg:whitespace-normal lg:border-0 lg:border-l-2 lg:px-5 lg:py-2 ${active ? "border-brand bg-brand text-ivory lg:border-accent lg:bg-transparent lg:font-semibold lg:text-brand-deep" : "border-line text-ink-soft hover:text-brand-deep lg:border-transparent"}`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
