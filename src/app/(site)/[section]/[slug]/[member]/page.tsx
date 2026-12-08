import type { Metadata } from "next";
import { school } from "@/config/school";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Blocks } from "@/components/blocks/Blocks";

export const metadata: Metadata = pageMeta({ title: "Terms & Conditions", description: "Terms of use for the Dankuni Modern Bharati Institute website.", path: "/terms" });

export default function Terms() {
  return (
    <>
      <PageHero title="Terms & conditions" lede="The terms on which this website is offered." compact crumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions", href: "/terms" }]} />
      <div className="container max-w-3xl py-14 md:py-20">
        <Blocks blocks={[
          { type: "prose", paragraphs: ["This template should be reviewed by the school management and its legal adviser before publication. Last reviewed: [DATE]."] },
          { type: "prose", heading: "Use of this website", paragraphs: [`This website is provided by ${school.name} for information about the school. Information is provided in good faith; official circulars, fee schedules and admission decisions issued by the school office prevail over any content on this site.`] },
          { type: "prose", heading: "Intellectual property", paragraphs: ["Text, photographs, logos and other material on this website belong to the school or are used with permission, and may not be reproduced without written consent. Photographs of students are published only with parental consent."] },
          { type: "prose", heading: "Online submissions", paragraphs: ["Submitting an enquiry or application through this website does not guarantee admission. An application is considered received only when a reference number is shown on screen and confirmed by the school."] },
          { type: "prose", heading: "External links", paragraphs: ["Links to external websites and portals are provided for convenience. The school is not responsible for the content or privacy practices of external sites."] },
          { type: "prose", heading: "Governing law", paragraphs: ["These terms are governed by the laws of India, with jurisdiction in the courts of Dankuni."] },
        ]} />
      </div>
    </>
  );
}
