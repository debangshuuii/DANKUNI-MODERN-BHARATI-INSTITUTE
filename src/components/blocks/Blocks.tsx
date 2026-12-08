import Link from "next/link";
import { ArrowRight, Check, UserRound } from "lucide-react";
import type { Block } from "@/content/types";
import { school } from "@/config/school";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/Text";
import { Accordion } from "./Accordion";
import { getAchievements, getDocuments, getEvents, getFaculty, getNotices } from "@/lib/data";
import type { AchievementCategory, DocumentCategory } from "@/lib/types";
import { PrincipalSection } from "@/components/home/PrincipalMessage";
import dynamic from "next/dynamic";
import { DocumentsList } from "@/components/features/DocumentsList";

// Interactive widgets are code-split so each page only loads the JavaScript it actually renders.
const AchievementsBrowser = dynamic(() => import("@/components/features/AchievementsBrowser").then((m) => m.AchievementsBrowser));
const EventCalendar = dynamic(() => import("@/components/features/EventCalendar").then((m) => m.EventCalendar));
const FacultyGrid = dynamic(() => import("@/components/features/FacultyGrid").then((m) => m.FacultyGrid));
const NoticeBoard = dynamic(() => import("@/components/features/NoticeBoard").then((m) => m.NoticeBoard));
const ApplicationForm = dynamic(() => import("@/components/forms/ApplicationForm").then((m) => m.ApplicationForm));
const EnquiryForm = dynamic(() => import("@/components/forms/EnquiryForm").then((m) => m.EnquiryForm));
const StatusChecker = dynamic(() => import("@/components/forms/StatusChecker").then((m) => m.StatusChecker));
const MessageForm = dynamic(() => import("@/components/forms/MessageForm").then((m) => m.MessageForm));

const H2 = ({ children }: { children: string }) => (
  <h2 className="mb-7 text-display-sm md:text-[1.9rem]"><T>{children}</T></h2>
);

async function ComponentBlock({ name, props = {} }: { name: string; props?: Record<string, string> }) {
  switch (name) {
    case "principal-message":
      return <PrincipalSection full />;
    case "faculty":
      return <FacultyGrid items={await getFaculty()} />;
    case "calendar":
      return <EventCalendar events={await getEvents()} />;
    case "achievements":
      return <AchievementsBrowser items={await getAchievements()} initial={(props.category as AchievementCategory) ?? "all"} />;
    case "documents": {
      const docs = await getDocuments();
      const cat = props.category as DocumentCategory | undefined;
      return <DocumentsList items={cat ? docs.filter((d) => d.category === cat) : docs} />;
    }
    case "notices":
      return <NoticeBoard items={await getNotices()} />;
    case "application-form":
      return <ApplicationForm />;
    case "enquiry-form":
      return <EnquiryForm />;
    case "status-checker":
      return <StatusChecker />;
    case "alumni-form":
      return (
        <div>
          <H2>Join the alumni network</H2>
          <MessageForm kind="alumni" />
        </div>
      );
    case "career-form":
      return <MessageForm kind="careers" />;
    case "houses":
      return (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {school.houses.map((h) => (
            <li key={h.name} className="relative overflow-hidden border border-line bg-white/70 p-6">
              <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: h.colour }} aria-hidden="true" />
              <span className="grid h-14 w-14 place-items-center rounded-full font-display text-2xl text-ivory" style={{ background: h.colour }} aria-hidden="true">
                {h.name.replace(/[\[\]]/g, "").charAt(0)}
              </span>
              <h3 className="mt-5 font-display text-xl"><T>{h.name}</T></h3>
              <p className="mt-1 text-sm text-ink-mute"><T>{h.value}</T></p>
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
}

export async function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-16 md:space-y-20">
      {blocks.map((b, i) => (
        <Reveal key={i} y={16}>
          <BlockView b={b} />
        </Reveal>
      ))}
    </div>
  );
}

async function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "prose":
      return (
        <section>
          {b.heading && <H2>{b.heading}</H2>}
          <div className="prose-school max-w-3xl text-[1.06rem]">
            {b.paragraphs.map((p, i) => <p key={i}><T>{p}</T></p>)}
          </div>
        </section>
      );
    case "features":
      return (
        <section>
          <H2>{b.heading}</H2>
          {b.intro && <p className="-mt-3 mb-8 text-sm text-ink-mute">{b.intro}</p>}
          <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
            {b.items.map((f) => (
              <li key={f.title} className="group bg-ivory p-7 transition-colors duration-500 hover:bg-white">
                {f.icon && <Icon name={f.icon} className="h-7 w-7 text-accent transition-transform duration-500 group-hover:-translate-y-0.5" />}
                <h3 className="mt-5 font-display text-xl"><T>{f.title}</T></h3>
                <p className="mt-2 text-[0.95rem] text-ink-soft"><T>{f.text}</T></p>
              </li>
            ))}
          </ul>
        </section>
      );
    case "facts":
      return (
        <section>
          <H2>{b.heading}</H2>
          <dl className="grid border-t border-line sm:grid-cols-2">
            {b.rows.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 border-b border-line py-4 sm:pr-8">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">{k}</dt>
                <dd className="text-[1.02rem] font-medium text-brand-deep"><T>{v}</T></dd>
              </div>
            ))}
          </dl>
        </section>
      );
    case "list":
      return (
        <section>
          <H2>{b.heading}</H2>
          <ul className={`grid gap-x-10 gap-y-3 ${b.columns === 2 ? "sm:grid-cols-2" : ""}`}>
            {b.items.map((it) => (
              <li key={it} className="flex gap-3 text-ink-soft">
                <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span><T>{it}</T></span>
              </li>
            ))}
          </ul>
        </section>
      );
    case "steps":
      return (
        <section>
          <H2>{b.heading}</H2>
          <ol className="relative space-y-0 border-l border-line">
            {b.items.map((s, i) => (
              <li key={s.title} className="relative pb-10 pl-10 last:pb-0">
                <span className="absolute -left-[19px] top-0 grid h-9 w-9 place-items-center rounded-full border border-accent bg-ivory font-display text-sm text-brand">{i + 1}</span>
                <h3 className="font-display text-xl"><T>{s.title}</T></h3>
                <p className="mt-2 max-w-2xl text-ink-soft"><T>{s.text}</T></p>
              </li>
            ))}
          </ol>
        </section>
      );
    case "faq":
      return (
        <section>
          <H2>{b.heading}</H2>
          <Accordion items={b.items} />
        </section>
      );
    case "table":
      return (
        <section>
          <H2>{b.heading}</H2>
          <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
            <table className="table-school min-w-[560px]">
              {b.caption && <caption className="caption-bottom pt-3 text-left text-xs text-ink-mute">{b.caption}</caption>}
              <thead>
                <tr>{b.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (j === 0 ? <th key={j} scope="row" className="!border-b !border-line !bg-transparent !text-[0.95rem] !font-semibold !normal-case !tracking-normal !text-brand-deep"><T>{c}</T></th> : <td key={j}><T>{c}</T></td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      );
    case "quote":
      return (
        <figure className="border-l-2 border-accent bg-white/60 px-8 py-10 md:px-12">
          <blockquote className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-light leading-snug text-brand-deep"><T>{b.text}</T></blockquote>
          <figcaption className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-accent">{b.cite}</figcaption>
        </figure>
      );
    case "people":
      return (
        <section>
          <H2>{b.heading}</H2>
          {b.intro && <p className="-mt-3 mb-8 text-sm text-ink-mute">{b.intro}</p>}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {b.people.map((p, i) => (
              <li key={i} className="flex items-center gap-4 border border-line bg-white/60 p-5">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand/10 text-brand" aria-hidden="true"><UserRound className="h-6 w-6" strokeWidth={1.25} /></span>
                <span>
                  <span className="block font-display text-lg text-brand-deep"><T>{p.name}</T></span>
                  <span className="block text-sm text-ink-soft"><T>{p.role}</T></span>
                  {p.note && <span className="block text-xs text-ink-mute"><T>{p.note}</T></span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      );
    case "timeline":
      return (
        <section>
          <H2>{b.heading}</H2>
          <ol className="relative">
            <span className="absolute bottom-2 left-[5.5rem] top-2 hidden w-px bg-line sm:block" aria-hidden="true" />
            {b.items.map((t, i) => (
              <li key={i} className="relative grid gap-2 pb-10 last:pb-0 sm:grid-cols-[5.5rem_1fr] sm:gap-10">
                <span className="font-display text-lg text-accent"><T>{t.year}</T></span>
                <div className="relative">
                  <span className="absolute -left-[2.85rem] top-2 hidden h-2.5 w-2.5 rotate-45 bg-accent sm:block" aria-hidden="true" />
                  <h3 className="font-display text-xl"><T>{t.title}</T></h3>
                  <p className="mt-1.5 max-w-2xl text-ink-soft"><T>{t.text}</T></p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    case "callout":
      return (
        <Link href={b.href} className="group flex flex-col justify-between gap-6 bg-brand p-8 text-ivory transition-colors hover:bg-brand-deep md:flex-row md:items-center md:p-10">
          <div>
            <p className="font-display text-2xl">{b.title}</p>
            <p className="mt-2 text-ivory/70">{b.text}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 font-semibold text-accent-soft">
            {b.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      );
    case "component":
      return <ComponentBlock name={b.name} props={b.props} />;
  }
}
