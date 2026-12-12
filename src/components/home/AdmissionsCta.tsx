import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { school } from "@/config/school";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/Text";

export function AdmissionsCta() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-deep py-24 text-ivory md:py-32" aria-labelledby="admissions-cta">
      <Photo label="Families on a campus tour" className="absolute inset-0 -z-10 opacity-40" caption={false} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-deep via-brand-deep/90 to-brand/80" />
      <div className="container">
        <Reveal className="max-w-2xl">
          <p className="eyebrow eyebrow-light">Admissions <T>{school.academicYear}</T></p>
          <h2 id="admissions-cta" className="mt-5 text-display-lg !text-ivory">Begin a conversation about your child’s future.</h2>
          <p className="mt-6 max-w-lg text-lede text-ivory/75">
            <T>{`Admissions are open from ${school.grades}, subject to eligibility and seat availability. Our admissions team will guide you through every step.`}</T>
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-accent">Make an enquiry <ArrowRight className="arrow h-4 w-4" /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
