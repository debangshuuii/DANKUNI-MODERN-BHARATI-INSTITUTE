"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { school } from "@/config/school";
import { T } from "@/components/ui/Text";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, reduce]);
  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      {n.toLocaleString("en-IN")}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

/** "School at a glance". Values come only from verified config; unverified figures are shown as placeholders, never as numbers. */
export function Stats() {
  return (
    <section className="relative overflow-hidden bg-brand py-20 text-ivory md:py-24" aria-labelledby="glance-title">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgb(var(--ivory)) 0 1px, transparent 1px 120px)" }} />
      <div className="container relative">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow eyebrow-light">School at a glance</p>
            <h2 id="glance-title" className="mt-4 text-display-md !text-ivory">A community built over generations.</h2>
          </div>
          <p className="max-w-sm text-sm text-ivory/60">Figures are published only from verified school records.</p>
        </div>
        <dl className="grid grid-cols-2 gap-px overflow-hidden bg-ivory/10 md:grid-cols-3 lg:grid-cols-5">
          {school.stats.map((s) => (
            <div key={s.label} className="bg-brand px-5 py-8 md:px-7">
              <dd className="font-display text-[clamp(2.4rem,4.4vw,3.6rem)] font-light leading-none text-ivory">
                {s.value !== null ? <Counter value={s.value} suffix={s.suffix} /> : <span title="Add the verified figure in src/config/school.ts" className="block">
                    <span className="text-ivory/40" aria-hidden="true">—</span>
                    <span className="ph mt-3 block font-sans text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-accent-soft">[Verified figure]</span>
                  </span>}
              </dd>
              <dt className="mt-4 text-[0.95rem] font-semibold text-ivory">{s.label}</dt>
              <p className="mt-1 text-xs text-ivory/55"><T>{s.note}</T></p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
