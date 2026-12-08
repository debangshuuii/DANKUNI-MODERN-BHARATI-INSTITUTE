"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonial } from "@/lib/types";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { T } from "@/components/ui/Text";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  if (!items.length) return null;
  const t = items[i];
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);
  return (
    <section className="py-24 md:py-32" aria-labelledby="voices-heading" aria-roledescription="carousel">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Voices of our community</p>
            <h2 id="voices-heading" className="mt-5 text-display-lg">In their words.</h2>
            <p className="mt-5 max-w-sm text-ink-soft">Testimonials are published only with the written consent of the parent, alumnus or student concerned.</p>
            <div className="mt-8 flex items-center gap-3">
              <button onClick={() => go(-1)} className="grid h-12 w-12 place-items-center border border-brand/25 text-brand hover:bg-brand hover:text-ivory" aria-label="Previous testimonial"><ChevronLeft className="h-5 w-5" /></button>
              <button onClick={() => go(1)} className="grid h-12 w-12 place-items-center border border-brand/25 text-brand hover:bg-brand hover:text-ivory" aria-label="Next testimonial"><ChevronRight className="h-5 w-5" /></button>
              <span className="ml-3 font-display text-sm text-ink-mute" aria-live="polite">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
            </div>
          </div>
          <div className="relative min-h-[300px] border-l border-line pl-8 md:pl-14 lg:col-span-8">
            <span aria-hidden="true" className="absolute -top-6 left-6 font-display text-[9rem] leading-none text-accent/25 md:left-12">“</span>
            <AnimatePresence mode="wait">
              <motion.figure key={t.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="relative pt-10" aria-roledescription="slide">
                <blockquote className="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] font-light leading-snug text-brand-deep"><T>{t.quote}</T></blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-4">
                  <span className="h-px w-10 bg-accent" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-brand-deep"><T>{t.name}</T></span>
                    <span className="block text-sm text-ink-mute"><T>{t.relation}</T></span>
                  </span>
                  {t.placeholder && <SampleBadge />}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
