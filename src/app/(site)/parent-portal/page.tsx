import type { Metadata } from "next";
import { school } from "@/config/school";
import { pageMeta } from "@/lib/seo";
import { PortalPage } from "../portal";

export const metadata: Metadata = pageMeta({ title: "Parent Portal", description: "Parent portal access for Dankuni Modern Bharati Institute.", path: "/parent-portal" });
export default function Page() {
  return <PortalPage who="Parent" url={school.portals.parent} features={["View attendance and report cards", "Pay fees online", "Read circulars and notices", "Track the school bus", "Book parent–teacher meetings", "Update contact details"]} />;
}
