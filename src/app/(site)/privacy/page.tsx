import type { Metadata } from "next";
import { school } from "@/config/school";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Blocks } from "@/components/blocks/Blocks";

export const metadata: Metadata = pageMeta({ title: "Privacy Policy", description: "How Dankuni Modern Bharati Institute collects, uses and protects personal information.", path: "/privacy" });

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy policy" lede="How we collect, use and protect the personal information you share through this website." compact crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy", href: "/privacy" }]} />
      <div className="container max-w-3xl py-14 md:py-20">
        <Blocks blocks={[
          { type: "prose", paragraphs: ["This policy template should be reviewed by the school management and its legal adviser, including for compliance with the Digital Personal Data Protection Act, 2023. Last reviewed: [DATE]."] },
          { type: "prose", heading: "Information we collect", paragraphs: ["We collect information you choose to submit through our forms: admission enquiries, applications (including uploaded documents), contact messages, alumni registrations and career expressions of interest. We do not use advertising trackers on this website."] },
          { type: "prose", heading: "How we use it", paragraphs: ["Information is used only to respond to your enquiry, process an admission application, or communicate with you about the purpose for which you contacted us. Application documents are stored in private, access-controlled storage and are visible only to authorised admissions staff."] },
          { type: "prose", heading: "Retention", paragraphs: ["Enquiries are retained for [PERIOD]. Applications that do not result in admission are deleted after [PERIOD]. Records of enrolled students are kept as required by law and board regulations."] },
          { type: "prose", heading: "Your rights", paragraphs: [`You may request access to, correction of, or deletion of your personal information by writing to ${school.contact.email}. We will respond within [NUMBER] working days.`] },
          { type: "prose", heading: "Contact", paragraphs: [`Grievance officer: [NAME], ${school.contact.email}, ${school.contact.phone}.`] },
        ]} />
      </div>
    </>
  );
}
