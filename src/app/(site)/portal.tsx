import Link from "next/link";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { school } from "@/config/school";
import { PageHero } from "@/components/ui/PageHero";
import { T } from "@/components/ui/Text";

export function PortalPage({ who, url, features }: { who: "Parent" | "Student"; url: string; features: string[] }) {
  return (
    <>
      <PageHero eyebrow="Portals" title={`${who} portal`} lede={`Secure online access for ${who.toLowerCase()}s of ${school.name}.`} compact crumbs={[{ label: "Home", href: "/" }, { label: `${who} Portal`, href: `/${who.toLowerCase()}-portal` }]} />
      <div className="container grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-display-sm">What you can do</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {features.map((f) => <li key={f} className="border border-line bg-white/60 px-5 py-4 text-ink-soft">{f}</li>)}
          </ul>
          <p className="mt-8 text-sm text-ink-mute">Login credentials are issued by the school office at the start of the academic year. If you have forgotten your password, please contact the office.</p>
        </div>
        <div className="lg:col-span-5">
          <div className="border border-line bg-white p-8">
            <LockKeyhole className="h-8 w-8 text-accent" strokeWidth={1.25} aria-hidden="true" />
            <h2 className="mt-5 font-display text-2xl">Sign in</h2>
            {url ? (
              <>
                <p className="mt-2 text-sm text-ink-soft">The portal opens on the school’s secure portal provider in a new tab.</p>
                <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full">Open {who.toLowerCase()} portal <ArrowUpRight className="h-4 w-4" /></a>
              </>
            ) : (
              <>
                <p className="mt-2 text-sm text-ink-soft">The online portal link has not been configured yet. Add the portal URL in <code className="text-xs">src/config/school.ts</code> (portals.{who.toLowerCase()}).</p>
                <p className="mt-4 text-sm text-ink-soft">For assistance, contact <strong><T>{school.contact.email}</T></strong>.</p>
                <Link href="/contact" className="btn btn-ghost mt-6 w-full">Contact the school office</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
