"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";

const spaces = [
  { title: "Main Academic Building", href: "/campus", photo: "Main academic building, exterior at golden hour", text: "The heart of the campus." },
  { title: "Classrooms", href: "/campus/smart-classrooms", photo: "Smart classroom with interactive panel", text: "Bright, flexible, digitally equipped." },
  { title: "Science Laboratories", href: "/campus/science-labs", photo: "Students conducting a chemistry experiment", text: "Physics, chemistry and biology." },
  { title: "Computer Laboratories", href: "/campus/computer-labs", photo: "Students coding in the computer laboratory", text: "Programming and digital skills." },
  { title: "Library", href: "/campus/library", photo: "Library reading room with tall shelves", text: "The intellectual heart of the school." },
  { title: "Auditorium", href: "/campus/auditorium", photo: "School auditorium with stage lighting", text: "Assemblies, performances and ceremonies." },
  { title: "Sports Grounds", href: "/campus/sports", photo: "Students on the school playing field", text: "Fields, courts and coaching." },
  { title: "Activity Rooms", href: "/campus/art-music", photo: "Art studio with student paintings", text: "Art, music and dance studios." },
];

export function CampusShowcase() {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 360) + 24), behavior: "smooth" });
  };
  return (
    <section className="overflow-hidden bg-ivory-dim/60 py-24 md:py-32" aria-labelledby="campus-heading">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Explore our campus" title="Spaces designed for learning and wonder." lede="Every building, laboratory and field has been planned around how children learn and grow." />
          <div className="mb-12 flex shrink-0 gap-2 md:mb-16">
            <button onClick={() => scroll(-1)} className="grid h-12 w-12 place-items-center border border-brand/25 text-brand transition-colors hover:bg-brand hover:text-ivory" aria-label="Previous facilities">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button onClick={() => scroll(1)} className="grid h-12 w-12 place-items-center border border-brand/25 text-brand transition-colors hover:bg-brand hover:text-ivory" aria-label="Next facilities">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
      <ul ref={track} className="scrollbar-none flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4" style={{ paddingInline: "var(--rail-pad)", scrollPaddingInline: "var(--rail-pad)" }} aria-label="Campus facilities">
        {spaces.map((s, i) => (
          <li key={s.href + s.title} className="w-[82vw] shrink-0 snap-start sm:w-[420px]">
            <Link href={s.href} className="group block">
              <div className="relative overflow-hidden">
                <Photo label={s.photo} className={`${i % 2 ? "aspect-[4/5]" : "aspect-[4/4.4]"} w-full`} sizes="420px" caption={false} imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-ivory/90 text-brand opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
                <span className="absolute left-4 top-4 font-display text-sm text-ivory/80">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-display-sm"><span className="link-underline">{s.title}</span></h3>
                  <p className="mt-1 text-sm text-ink-mute">{s.text}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
        <li className="w-1 shrink-0" aria-hidden="true" />
      </ul>
      <div className="container mt-10">
        <Link href="/campus" className="btn btn-ghost">View all facilities <ArrowRight className="arrow h-4 w-4" /></Link>
      </div>
    </section>
  );
}
