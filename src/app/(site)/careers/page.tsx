import type { Metadata } from "next";
import { school } from "@/config/school";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Blocks } from "@/components/blocks/Blocks";

export const metadata: Metadata = pageMeta({ title: "Careers", description: "Teaching and staff opportunities at Dankuni Modern Bharati Institute.", path: "/careers" });

const hr = school.contact.departments.find((d) => d.name.startsWith("Human"));

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Teach with us." lede="We look for educators who know their subject deeply, care about children and want to keep growing as professionals." crumbs={[{ label: "Home", href: "/" }, { label: "Careers", href: "/careers" }]} photo="Faculty members in the staff room" />
      <div className="container max-w-4xl py-14 md:py-20">
        <Blocks
          blocks={[
            { type: "features", heading: "Why work here", items: [
              { title: "Professional growth", text: "Regular in-service training, peer observation and support for further qualifications.", icon: "graduation" },
              { title: "Collegial culture", text: "Departments that plan together and share good practice.", icon: "users" },
              { title: "Well-resourced classrooms", text: "Smart classrooms, laboratories and a well-stocked library.", icon: "monitor" },
              { title: "Meaningful work", text: "The chance to shape young lives in a values-led community.", icon: "heart" },
            ] },
            { type: "prose", heading: "Current openings", paragraphs: ["[CURRENT VACANCIES — list open positions with required qualifications, or state that there are no current openings.]", `To apply, email your CV and a short covering letter to ${hr?.email ?? "[HR EMAIL]"}, and submit the expression of interest form below so that we have your details on record.`] },
            { type: "component", name: "career-form" },
          ]}
        />
      </div>
    </>
  );
}
