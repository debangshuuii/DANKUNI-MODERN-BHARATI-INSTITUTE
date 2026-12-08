import type { Metadata } from "next";
import { Suspense } from "react";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SearchResults } from "@/components/features/SearchResults";

export const metadata: Metadata = { ...pageMeta({ title: "Search", description: "Search the Dankuni Modern Bharati Institute website.", path: "/search" }), robots: { index: false } };

export default function SearchPage() {
  return (
    <>
      <PageHero title="Search" lede="Find pages, admission information, events, notices and documents." compact crumbs={[{ label: "Home", href: "/" }, { label: "Search", href: "/search" }]} />
      <div className="container max-w-4xl py-14 md:py-20">
        <Suspense fallback={<p className="text-ink-mute">Loading search…</p>}><SearchResults /></Suspense>
      </div>
    </>
  );
}
