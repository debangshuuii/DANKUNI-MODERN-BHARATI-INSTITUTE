import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { school } from "@/config/school";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/Text";

export const principalMessage = {
  excerpt: "[OPENING OF THE PRINCIPAL’S MESSAGE — two or three sentences welcoming families and describing what the school stands for. To be written or approved by the Principal.]",
  full: [
    "[PARAGRAPH 1 — Welcome and the Principal’s view of the school’s purpose.]",
    "[PARAGRAPH 2 — How the school approaches learning, character and the wellbeing of each child.]",
    "[PARAGRAPH 3 — The partnership between school and families, and an invitation to visit.]",
  ],
};

export function PrincipalSection({ full = false }: { full?: boolean }) {
  const p = school.principal;
  return (
    <section className={full ? "" : "bg-ivory-dim/60 py-24 md:py-32"} aria-labelledby="principal-heading">
      <div className={full ? "" : "container"}>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="relative lg:col-span-5">
            <div className="absolute -left-4 -top-4 h-full w-full border border-accent/40" aria-hidden="true" />
            <Photo label="Portrait of the Principal" src={p.portrait} className="relative aspect-[4/5] w-full" sizes="(min-width:1024px) 40vw, 100vw" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            {!full && <p className="eyebrow">From the Principal’s desk</p>}
            <Quote className="mt-6 h-10 w-10 text-accent" strokeWidth={1} aria-hidden="true" />
            <h2 id="principal-heading" className="sr-only">Principal’s message</h2>
            <blockquote className="mt-4 font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-light leading-snug text-brand-deep">
              <T>{principalMessage.excerpt}</T>
            </blockquote>
            {full && (
              <div className="prose-school mt-8 max-w-2xl">
                {principalMessage.full.map((para, i) => <p key={i}><T>{para}</T></p>)}
              </div>
            )}
            <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
              <div>
                <p className="font-display text-3xl italic text-brand" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}><T>{p.name}</T></p>
                <p className="mt-1 text-sm text-ink-mute"><T>{`${p.designation} · ${p.qualifications}`}</T></p>
              </div>
              {!full && (
                <Link href="/about/principals-message" className="btn btn-ghost">Read full message <ArrowRight className="arrow h-4 w-4" /></Link>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
