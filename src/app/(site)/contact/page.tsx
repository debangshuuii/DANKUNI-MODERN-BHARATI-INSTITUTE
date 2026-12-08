import type { Metadata } from "next";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { school } from "@/config/school";
import { getContact, mailHref, telHref } from "@/lib/contact";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { T } from "@/components/ui/Text";
import { MapEmbed } from "@/components/layout/MapEmbed";
import { SocialLinks, hasSocial } from "@/components/layout/Social";
import { MessageForm } from "@/components/forms/MessageForm";

export const metadata: Metadata = pageMeta({ title: "Contact Us", description: "Address, phone, email, office hours, directions and department contacts for Dankuni Modern Bharati Institute.", path: "/contact" });

function Contactable({ value, kind }: { value: string; kind: "tel" | "mail" }) {
  const href = kind === "tel" ? telHref(value) : mailHref(value);
  return href ? <a href={href} className="break-all font-medium text-brand-deep hover:text-brand">{value}</a> : <span className="font-medium text-brand-deep"><T>{value}</T></span>;
}

export default async function ContactPage() {
  const c = await getContact();
  return (
    <>
      <PageHero eyebrow="Contact" title="We would be glad to hear from you." lede="Visit, call or write to us. For admissions, the quickest route is the admission enquiry form." crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us", href: "/contact" }]} photo="Admissions counsellor speaking with a family" />
      <div className="container py-16 md:py-24">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <div className="space-y-6">
              <p className="flex gap-4"><MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" /><span><span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-mute">Address</span><span className="font-medium text-brand-deep"><T>{c.address}</T></span></span></p>
              <p className="flex gap-4"><Phone className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" /><span><span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-mute">Phone</span><Contactable value={c.phone} kind="tel" /></span></p>
              <p className="flex gap-4"><Mail className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" /><span><span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-mute">Email</span><Contactable value={c.email} kind="mail" /></span></p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-display text-2xl"><Clock className="h-5 w-5 text-accent" aria-hidden="true" /> Office hours</h2>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                {c.officeHours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 py-3 text-sm"><dt className="text-ink-soft">{h.days}</dt><dd className="font-medium text-brand-deep"><T>{h.hours}</T></dd></div>
                ))}
              </dl>
            </div>
            {hasSocial() && (
              <div>
                <h2 className="font-display text-2xl">Follow us</h2>
                <SocialLinks className="mt-4" />
              </div>
            )}
          </div>
          <div className="lg:col-span-7">
            <MapEmbed address={c.address} className="aspect-[4/3] w-full text-ink-soft md:aspect-[16/10]" />
            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-md text-sm text-ink-soft">
                <h2 className="font-display text-xl text-brand-deep">Directions</h2>
                <p className="mt-2"><T>[DIRECTIONS — nearest landmark, metro / bus stop, and parking information for visitors.]</T></p>
              </div>
              {school.contact.mapDirectionsUrl && (
                <a href={school.contact.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Navigation className="h-4 w-4" /> Get directions</a>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="border-t border-line bg-ivory-dim/50 py-16 md:py-24" aria-labelledby="departments">
        <div className="container">
          <h2 id="departments" className="text-display-md">Department contacts</h2>
          <ul className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {school.contact.departments.map((d) => (
              <li key={d.name} className="bg-ivory p-6">
                <p className="font-display text-xl text-brand-deep">{d.name}</p>
                <p className="mt-3 flex items-center gap-2 text-sm"><Mail className="h-4 w-4 text-accent" aria-hidden="true" /><Contactable value={d.email} kind="mail" /></p>
                <p className="mt-1.5 flex items-center gap-2 text-sm"><Phone className="h-4 w-4 text-accent" aria-hidden="true" /><Contactable value={d.phone} kind="tel" /></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="write">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Write to us</p>
            <h2 id="write" className="mt-4 text-display-md">Send a message</h2>
            <p className="mt-4 text-ink-soft">Choose the relevant department and we will route your message to the right person. For admissions, please use the <a href="/admissions/enquiry" className="font-semibold text-brand underline">admission enquiry form</a>.</p>
          </div>
          <div className="lg:col-span-8"><MessageForm kind="contact" /></div>
        </div>
      </section>
    </>
  );
}
