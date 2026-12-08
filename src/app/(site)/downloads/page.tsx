import type { Metadata } from "next";
import { getDocuments } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { DocumentsList } from "@/components/features/DocumentsList";

export const metadata: Metadata = pageMeta({ title: "Download Centre", description: "Prospectus, admission guidelines, academic calendar, syllabus, mandatory disclosures, policies and forms.", path: "/downloads" });

export default async function Downloads() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Download centre" lede="Official documents from the school office, grouped by category. All files are PDFs unless noted." compact crumbs={[{ label: "Home", href: "/" }, { label: "Download Centre", href: "/downloads" }]} />
      <div className="container max-w-5xl py-14 md:py-20"><DocumentsList items={await getDocuments()} grouped /></div>
    </>
  );
}
