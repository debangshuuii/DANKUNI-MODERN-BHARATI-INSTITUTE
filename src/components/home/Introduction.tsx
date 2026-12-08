import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { school } from "@/config/school";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/Text";
import { principalMessage } from "./PrincipalMessage";

export function Introduction() {
  return (
    <section id="introduction" className="py-24 md:py-36" aria-labelledby="intro-heading">
      <div className="container grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pr-10">
          <Reveal>
            <p className="eyebrow">Welcome to <T>{school.shortName}</T></p>
            <h2 id="intro-heading" className="mt-6 text-display-lg text-balance">
              An education that shapes <em className="font-normal italic text-brand-soft">who</em> students become, not only what they know.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="prose-school mt-8 max-w-xl text-[1.05rem]">
              <p><T>{`Founded in ${school.established}, ${school.name} has grown into a school community in ${school.location.city} where serious academic work sits alongside sport, the arts and service.`}</T></p>
              <p>We ask a great deal of our students — clear thinking, honest effort and care for others — and we give them the teachers, spaces and opportunities to rise to it.</p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="/about" className="btn btn-primary">Discover Our School <ArrowRight className="arrow h-4 w-4" /></Link>
              <Link href="/about/history" className="group text-sm font-semibold text-brand"><span className="link-underline">Our history & heritage</span></Link>
            </div>
          </Reveal>
        </div>
        <div className="relative lg:col-span-6">
          <Reveal y={40} className="ml-auto w-[86%]">
            <Photo label="Students walking through the campus courtyard" className="aspect-[4/5] w-full" sizes="(min-width:1024px) 45vw, 90vw" />
          </Reveal>
          <Reveal delay={0.2} y={60} className="absolute -bottom-10 left-0 hidden w-[46%] border-[6px] border-ivory shadow-lift sm:block">
            <Photo label="Library reading room with tall shelves" className="aspect-[3/4] w-full" caption={false} sizes="25vw" />
          </Reveal>
          <Reveal delay={0.35} className="relative mt-20 max-w-sm bg-white p-7 shadow-soft sm:ml-auto sm:-mt-16 sm:mr-6">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-accent">Principal’s message</p>
            <p className="mt-3 line-clamp-4 font-display text-lg leading-snug text-brand-deep"><T>{principalMessage.excerpt}</T></p>
            <Link href="/about/principals-message" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">
              <T>{school.principal.name}</T> <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
