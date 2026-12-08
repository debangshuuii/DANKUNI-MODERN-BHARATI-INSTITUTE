import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const big = [
  { title: "Sports", href: "/beyond-academics/sports-athletics", photo: "Athletics track meet", cls: "md:col-span-2 md:row-span-2" },
  { title: "Performing Arts", href: "/beyond-academics/dance", photo: "Students performing a classical dance", cls: "md:row-span-2" },
  { title: "Robotics", href: "/beyond-academics/robotics", photo: "Students building a robot", cls: "" },
  { title: "Debate", href: "/beyond-academics/debate", photo: "Debate competition in the auditorium", cls: "" },
];
const chips = [
  { title: "Music", href: "/beyond-academics/music" },
  { title: "Dance", href: "/beyond-academics/dance" },
  { title: "Drama", href: "/student-life/annual-functions" },
  { title: "Science Clubs", href: "/beyond-academics/science-exhibitions" },
  { title: "Cultural Programmes", href: "/student-life/celebrations" },
  { title: "Community Engagement", href: "/beyond-academics/community-service" },
  { title: "Leadership", href: "/student-life/leadership" },
  { title: "Art & Craft", href: "/beyond-academics/art-craft" },
  { title: "Yoga", href: "/beyond-academics/yoga" },
  { title: "School Clubs", href: "/beyond-academics/clubs" },
];

export function BeyondClassroom() {
  return (
    <section className="py-24 md:py-32" aria-labelledby="beyond-heading">
      <div className="container">
        <SectionHeading eyebrow="Beyond the classroom" title="On the field, on the stage, in the community." lede="Every student has a place to discover a talent, take a risk and learn to lead." action={{ href: "/beyond-academics", label: "All activities" }} />
        <div className="grid auto-rows-[220px] gap-4 md:grid-cols-4 md:auto-rows-[240px]">
          {big.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08} className={b.cls}>
              <Link href={b.href} className="group relative block h-full overflow-hidden">
                <Photo label={b.photo} className="absolute inset-0" caption={false} sizes="(min-width:768px) 50vw, 100vw" imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-brand-deep/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <h3 className="font-display text-2xl !text-ivory md:text-3xl">{b.title}</h3>
                  <ArrowUpRight className="h-6 w-6 text-accent transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <ul className="flex flex-wrap gap-2.5">
            {chips.map((c) => (
              <li key={c.title}>
                <Link href={c.href} className="inline-flex items-center gap-2 border border-line bg-white/60 px-4 py-2.5 text-sm font-medium text-brand-deep transition-all hover:border-brand hover:bg-brand hover:text-ivory">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
