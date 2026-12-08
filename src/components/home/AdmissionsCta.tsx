import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { school } from "@/config/school";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/Text";

const steps = ["Enquire", "Visit the campus", "Apply online", "Interaction", "Confirmation"];
const dates: [string, string][] = [["Registration opens", "[DATE]"], ["Last date to apply", "[DATE]"], ["Interactions", "[DATE RANGE]"], ["Session begins", "[DATE]"]];

export function AdmissionsCta() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-deep py-24 text-ivory md:py-32" aria-labelledby="admissions-cta">
      <Photo label="Families on a campus tour" className="absolute inset-0 -z-10 opacity-40" caption={false} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-deep via-brand-deep/90 to-brand/80" />
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow eyebrow-light">Admissions <T>{school.academicYear}</T></p>
            <h2 id="admissions-cta" className="mt-5 text-display-lg !text-ivory">Begin a conversation about your child’s future.</h2>
            <p className="mt-6 max-w-lg text-lede text-ivory/75">
              <T>{`Admissions are open from ${school.grades}, subject to eligibility and seat availability. Our admissions team will guide you through every step.`}</T>
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/admissions/enquiry" className="btn btn-accent">Make an enquiry <ArrowRight className="arrow h-4 w-4" /></Link>
              <Link href="/admissions/prospectus" className="btn btn-ghost-light"><Download className="h-4 w-4" /> Download prospectus</Link>
            </div>
            <ol className="mt-14 grid grid-cols-5 gap-2 text-[0.72rem] sm:text-xs">
              {steps.map((s, i) => (
                <li key={s} className="border-t-2 border-accent/40 pt-3 first:border-accent">
                  <span className="block font-display text-lg text-accent">{i + 1}</span>
                  <span className="text-ivory/70">{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <div className="border border-ivory/15 bg-brand-deep/60 p-8 backdrop-blur-sm md:p-10">
              <h3 className="font-display text-2xl !text-ivory">Important dates</h3>
              <dl className="mt-6 divide-y divide-ivory/10">
                {dates.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-4 py-4 text-sm">
                    <dt className="text-ivory/70">{k}</dt>
                    <dd className="font-semibold text-ivory"><T>{v}</T></dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-10 font-display text-2xl !text-ivory">Eligibility</h3>
              <p className="mt-3 text-sm text-ivory/70">Age criteria are as on <T>[CUT-OFF DATE]</T>, in line with <T>{school.board}</T> and state guidelines.</p>
              <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
                <Link href="/admissions/procedure" className="inline-flex items-center gap-2 font-semibold text-accent-soft hover:text-ivory">Procedure <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/admissions/eligibility" className="inline-flex items-center gap-2 font-semibold text-accent-soft hover:text-ivory">Eligibility <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/admissions/important-dates" className="inline-flex items-center gap-2 font-semibold text-accent-soft hover:text-ivory">All dates <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/admissions/apply" className="inline-flex items-center gap-2 font-semibold text-accent-soft hover:text-ivory">Apply online <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
