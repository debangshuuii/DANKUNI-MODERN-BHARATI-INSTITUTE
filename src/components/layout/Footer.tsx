import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { school } from "@/config/school";
import { getContact, mailHref, telHref } from "@/lib/contact";
import { Crest } from "@/components/ui/Crest";
import { T } from "@/components/ui/Text";
import { MapEmbed } from "./MapEmbed";
import { SocialLinks } from "./Social";

const quick = [
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Campus & Facilities", href: "/campus" },
  { label: "Beyond Academics", href: "/beyond-academics" },
  { label: "Student Life", href: "/student-life" },
  { label: "News & Events", href: "/news" },
  { label: "Gallery", href: "/gallery" },
];
const important = [
  { label: "Mandatory Public Disclosure", href: "/mandatory-disclosure" },
  { label: "Download Centre", href: "/downloads" },
  { label: "Academic Calendar", href: "/news/calendar" },
  { label: "Notice Board", href: "/news/notices" },
  { label: "Fee Structure", href: "/admissions/fee-structure" },
  { label: "Parent Portal", href: "/parent-portal" },
  { label: "Student Portal", href: "/student-portal" },
  { label: "Careers", href: "/careers" },
];

export async function Footer() {
  const c = await getContact();
  const tel = telHref(c.phone);
  const mail = mailHref(c.email);
  return (
    <footer className="relative overflow-hidden bg-brand-deep text-ivory/75">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-accent/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full border border-accent/10" />

      {/* CTA band */}
      <div className="border-b border-ivory/10">
        <div className="container flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
          <div>
            <p className="eyebrow eyebrow-light">Admissions <T>{school.academicYear}</T></p>
            <p className="mt-4 max-w-xl font-display text-3xl leading-tight text-ivory md:text-4xl">Visit the campus. Meet our teachers. See the school for yourself.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admissions/enquiry" className="btn btn-accent">Admission Enquiry <ArrowRight className="arrow h-4 w-4" /></Link>
            <Link href="/admissions/prospectus" className="btn btn-ghost-light">Download Prospectus</Link>
          </div>
        </div>
      </div>

      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" className="flex items-center gap-3.5">
            <Crest className="h-12 w-12" light />
            <span className="font-display text-2xl text-ivory"><T>{school.name}</T></span>
          </Link>
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed">
            <T>{`${school.tagline}. A ${school.board} school in ${school.location.city}, educating young people since ${school.established}.`}</T>
          </p>
          <SocialLinks light className="mt-6" />
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-accent">Explore</p>
          <ul className="space-y-2.5 text-[0.95rem]">
            {quick.map((l) => (
              <li key={l.href}><Link href={l.href} className="link-underline hover:text-ivory">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Important links" className="lg:col-span-3">
          <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-accent">Important</p>
          <ul className="space-y-2.5 text-[0.95rem]">
            {important.map((l) => (
              <li key={l.href}><Link href={l.href} className="link-underline hover:text-ivory">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2 lg:col-span-3">
          <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-accent">Contact</p>
          <address className="space-y-4 text-[0.95rem] not-italic">
            <p className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" /><span><T>{c.address}</T></span></p>
            <p className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {tel ? <a href={tel} className="hover:text-ivory">{c.phone}</a> : <T>{c.phone}</T>}
            </p>
            <p className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {mail ? <a href={mail} className="break-all hover:text-ivory">{c.email}</a> : <T>{c.email}</T>}
            </p>
          </address>
          <MapEmbed address={c.address} className="mt-6 aspect-[16/9] w-full text-ivory/70" />
          <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ivory hover:text-accent">
            Directions & department contacts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container flex flex-col gap-3 py-6 text-[0.82rem] text-ivory/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} <T>{school.name}</T>. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy" className="hover:text-ivory">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-ivory">Terms & Conditions</Link></li>
            <li><Link href="/mandatory-disclosure" className="hover:text-ivory">Public Disclosure</Link></li>
            <li><Link href="/search" className="hover:text-ivory">Site Search</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
