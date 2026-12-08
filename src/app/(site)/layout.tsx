import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getAnnouncements } from "@/lib/data";
import { school, siteUrl, fullAddress, isPlaceholder } from "@/config/school";

export const revalidate = 60;

function orgJsonLd() {
  const clean = (v: string) => (isPlaceholder(v) ? undefined : v);
  const sameAs = Object.values(school.social).filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@type": ["School", "EducationalOrganization"],
    name: school.name,
    url: siteUrl,
    foundingDate: clean(school.established),
    email: clean(school.contact.email),
    telephone: clean(school.contact.phone),
    address: {
      "@type": "PostalAddress",
      streetAddress: clean(school.contact.address.line1),
      addressLocality: clean(school.contact.address.city),
      addressRegion: clean(school.contact.address.state),
      postalCode: clean(school.contact.address.pincode),
      addressCountry: "IN",
    },
    ...(sameAs.length ? { sameAs } : {}),
    description: `${school.name}, ${fullAddress()}`,
  };
  return JSON.stringify(data);
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const announcements = await getAnnouncements();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgJsonLd() }} />
      <Header announcements={announcements} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
