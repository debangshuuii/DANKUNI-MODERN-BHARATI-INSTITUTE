import type { Metadata } from "next";
import { school, fullAddress } from "@/config/school";
import { getDocuments } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Blocks } from "@/components/blocks/Blocks";
import { DocumentsList } from "@/components/features/DocumentsList";

export const metadata: Metadata = pageMeta({ title: "Mandatory Public Disclosure", description: "Mandatory public disclosure information of Dankuni Modern Bharati Institute as required by the affiliating board.", path: "/mandatory-disclosure" });

export default async function Disclosure() {
  const docs = (await getDocuments()).filter((d) => d.category === "disclosure");
  return (
    <>
      <PageHero eyebrow="Statutory information" title="Mandatory public disclosure" lede="Information published in accordance with the requirements of the affiliating board. Enter values exactly as they appear on official records." compact crumbs={[{ label: "Home", href: "/" }, { label: "Mandatory Disclosure", href: "/mandatory-disclosure" }]} />
      <div className="container max-w-5xl space-y-16 py-14 md:py-20">
        <Blocks
          blocks={[
            { type: "table", heading: "A. General information", columns: ["Information", "Details"], rows: [
              ["Name of the school", school.name], ["Affiliation number", school.affiliationNumber], ["School code", school.schoolCode],
              ["Complete address with PIN code", fullAddress()], ["Principal name & qualification", `${school.principal.name}, ${school.principal.qualifications}`],
              ["School email ID", school.contact.email], ["Contact details", school.contact.phone],
            ] },
            { type: "table", heading: "B. Documents and information", caption: "Upload each document via the admin dashboard (Documents → category: Mandatory Disclosures).", columns: ["Document", "Status"], rows: [
              ["Copies of affiliation / upgradation letter and recent extension of affiliation", "[UPLOAD]"], ["Copies of societies / trust / company registration / renewal certificate", "[UPLOAD]"],
              ["Copy of No Objection Certificate (NOC) issued by the state government", "[UPLOAD]"], ["Copies of recognition certificate under RTE Act, 2009", "[UPLOAD]"],
              ["Copy of valid building safety certificate", "[UPLOAD]"], ["Copy of valid fire safety certificate", "[UPLOAD]"],
              ["Copy of DEO certificate for affiliation / upgradation", "[UPLOAD]"], ["Copies of valid water, health and sanitation certificates", "[UPLOAD]"],
            ] },
            { type: "table", heading: "C. Result and academics", columns: ["Item", "Details"], rows: [
              ["Fee structure of the school", "See Fee Structure page"], ["Annual academic calendar", "See Academic Calendar"], ["List of School Management Committee (SMC)", "[UPLOAD]"],
              ["List of Parent–Teacher Association (PTA) members", "[UPLOAD]"], ["Last three-year result of the board examination", "See Academic Results"],
            ] },
            { type: "table", heading: "D. Staff (teaching)", columns: ["Item", "Details"], rows: [
              ["Principal", school.principal.name], ["Total number of teachers", "[NUMBER]"], ["PGT / TGT / PRT", "[NUMBER] / [NUMBER] / [NUMBER]"],
              ["Teacher–section ratio", "[RATIO]"], ["Details of special educator", "[DETAILS]"], ["Details of counsellor and wellness teacher", "[DETAILS]"],
            ] },
            { type: "table", heading: "E. School infrastructure", columns: ["Item", "Details"], rows: [
              ["Total campus area (in sq. mtr.)", "[AREA]"], ["Number and size of classrooms", "[NUMBER] · [SIZE]"], ["Number and size of laboratories", "[NUMBER] · [SIZE]"],
              ["Internet facility", "[YES / NO]"], ["Number of girls’ toilets", "[NUMBER]"], ["Number of boys’ toilets", "[NUMBER]"],
              ["Link of YouTube video of the inspection of school infrastructure", "[LINK]"],
            ] },
          ]}
        />
        <section>
          <h2 className="mb-6 text-display-sm">Disclosure documents</h2>
          <DocumentsList items={docs} />
        </section>
      </div>
    </>
  );
}
