import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { T } from "./Text";

export function SectionHeading({
  eyebrow, title, lede, light = false, action, align = "left",
}: {
  eyebrow: string; title: string; lede?: string; light?: boolean;
  action?: { href: string; label: string }; align?: "left" | "center";
}) {
  return (
    <div className={`mb-12 flex flex-col gap-6 md:mb-16 ${align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
        <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p>
        <h2 className={`mt-5 text-display-lg text-balance ${light ? "!text-ivory" : ""}`}>
          <T>{title}</T>
        </h2>
        {lede && <p className={`mt-5 max-w-2xl text-lede text-pretty ${light ? "text-ivory/75" : "text-ink-soft"} ${align === "center" ? "mx-auto" : ""}`}><T>{lede}</T></p>}
      </Reveal>
      {action && (
        <Reveal delay={0.1} className="shrink-0">
          <Link href={action.href} className={`group inline-flex items-center gap-2 text-sm font-semibold ${light ? "text-ivory" : "text-brand"}`}>
            <span className="link-underline">{action.label}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      )}
    </div>
  );
}
