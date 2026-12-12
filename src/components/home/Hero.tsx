"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { school } from "@/config/school";
import { Photo } from "@/components/ui/Photo";
import { T } from "@/components/ui/Text";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  const loopTrim = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (e.currentTarget.currentTime >= 6) {
      e.currentTarget.currentTime = 0;
      void e.currentTarget.play();
    }
  };

  return (
    <section ref={ref} className="relative isolate flex min-h-[min(92svh,960px)] items-end overflow-hidden bg-brand-deep text-ivory" aria-labelledby="hero-title">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10 will-change-transform">
        <Photo label="Main academic building, exterior at golden hour" className="h-full w-full" priority caption={false} sizes="100vw" />
        <video
          src="/videos/hero-campus.mp4#t=0,6"
          autoPlay={!reduce}
          loop
          muted
          playsInline
          onTimeUpdate={loopTrim}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[center_52%] opacity-100 brightness-95 contrast-[1.06]"
        />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-deep/85 via-transparent to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-deep/55 via-transparent to-transparent" />

      {/* Fine architectural frame */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 hidden border border-ivory/10 md:block lg:inset-6" />

      <motion.div style={{ opacity: fade }} className="container relative pb-14 pt-28 md:pb-20 lg:pb-24">
        <motion.p {...rise(0.1)} className="eyebrow eyebrow-light">
          <T>{`Established ${school.established} · ${school.location.city}`}</T>
        </motion.p>

        <h1 id="hero-title" className="mt-7 max-w-5xl font-display text-display-xl font-light !text-ivory">
          <motion.span {...rise(0.25)} className="block">
            Where <em className="font-normal italic text-accent-soft">Curiosity</em>
          </motion.span>
          <motion.span {...rise(0.4)} className="block pl-[0.6em] sm:pl-[1.2em]">
            Becomes Capability.
          </motion.span>
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <motion.p {...rise(0.6)} className="max-w-xl text-lede text-ivory/80 md:col-span-6">
            <T>{`${school.name} offers a rigorous ${school.board} education from ${school.grades}, in a community where every child is known, challenged and encouraged to grow.`}</T>
          </motion.p>
          <motion.div {...rise(0.75)} className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <a href="#introduction" className="btn btn-accent">
              Explore Our School <ArrowRight className="arrow h-4 w-4" />
            </a>
            <Link href="/admissions" className="btn btn-ghost-light">
              Admissions Open
            </Link>
          </motion.div>
        </div>

        <motion.dl {...rise(0.95)} className="mt-14 grid grid-cols-2 gap-y-5 border-t border-ivory/15 pt-6 text-sm sm:grid-cols-4">
          {[
            ["Affiliation", school.board],
            ["Classes", school.grades],
            ["School type", school.type],
            ["Location", `${school.location.city}, ${school.location.state}`],
          ].map(([k, v]) => (
            <div key={k} className="pr-4">
              <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-accent">{k}</dt>
              <dd className="mt-1 truncate text-ivory/85"><T>{v}</T></dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.a
        href="#introduction"
        aria-label="Scroll to introduction"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 right-8 hidden h-12 w-12 place-items-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-accent hover:text-accent lg:grid"
      >
        <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" />
      </motion.a>
    </section>
  );
}
