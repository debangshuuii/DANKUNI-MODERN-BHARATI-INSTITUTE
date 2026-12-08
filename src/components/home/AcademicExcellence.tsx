"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/Text";

const pillars = [
  { key: "philosophy", title: "Educational philosophy", text: "We believe children learn best when they are known well, challenged appropriately and given real responsibility for their own growth.", href: "/about/philosophy", photo: "Teacher and small group of students in discussion" },
  { key: "method", title: "Teaching methodology", text: "Clear explanation, active practice and constant checking for understanding — so that every student builds secure knowledge step by step.", href: "/academics/methodology", photo: "Teacher explaining a concept at the board" },
  { key: "curriculum", title: "Curriculum", text: "The WBCHSE & WBBSE curriculum, enriched with projects, reading programmes, laboratory work and co-scholastic learning.", href: "/academics/curriculum", photo: "Open textbooks and notebooks on a classroom desk" },
  { key: "programmes", title: "Academic programmes", text: "Five carefully sequenced stages, from play-based early years to specialised senior secondary streams.", href: "/academics", photo: "Students working in a sunlit classroom" },
  { key: "exams", title: "Examination preparation", text: "Regular assessment, detailed feedback, pre-board practice and remedial support that prepare students with confidence.", href: "/academics/examinations", photo: "Examination hall prepared for an assessment" },
  { key: "digital", title: "Digital learning", text: "Smart classrooms, computer laboratories and a filtered network — technology used wherever it genuinely improves learning.", href: "/campus/smart-classrooms", photo: "Smart classroom with interactive panel" },
  { key: "results", title: "Academic achievements", text: "Board results and academic honours, published only from officially declared and verified records.", href: "/academics/results", photo: "Students receiving results in the school hall" },
];

export function AcademicExcellence() {
  const [active, setActive] = useState(0);
  const p = pillars[active];
  return (
    <section className="py-24 md:py-32" aria-labelledby="academics-heading">
      <div className="container">
        <SectionHeading eyebrow="Academic excellence" title="Rigour that builds understanding." lede="Our academic programme is designed for depth: secure knowledge, clear thinking and the confidence to apply both." action={{ href: "/academics", label: "Explore academics" }} />
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div role="tablist" aria-label="Academic pillars" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 scrollbar-none lg:col-span-5 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
            {pillars.map((x, i) => (
              <button
                key={x.key}
                role="tab"
                id={`tab-${x.key}`}
                aria-selected={i === active}
                aria-controls="pillar-panel"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`group relative flex shrink-0 items-center gap-5 whitespace-nowrap border px-4 py-3 text-left transition-colors lg:whitespace-normal lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-5 ${i === active ? "border-brand bg-brand text-ivory lg:bg-transparent lg:text-brand-deep" : "border-line text-ink-soft hover:text-brand-deep"}`}
              >
                <span className="hidden font-display text-sm text-accent lg:block">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-lg lg:text-2xl">{x.title}</span>
                <span className={`absolute bottom-[-1px] left-0 hidden h-[2px] bg-accent transition-all duration-500 lg:block ${i === active ? "w-full" : "w-0"}`} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div id="pillar-panel" role="tabpanel" aria-labelledby={`tab-${p.key}`} className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div key={p.key} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                <Photo label={p.photo} className="aspect-[16/10] w-full" sizes="(min-width:1024px) 55vw, 100vw" />
                <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                  <p className="max-w-xl text-lede text-ink-soft"><T>{p.text}</T></p>
                  <Link href={p.href} className="btn btn-ghost">
                    Learn more <ArrowRight className="arrow h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
