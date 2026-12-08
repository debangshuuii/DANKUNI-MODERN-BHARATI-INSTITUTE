import type { Metadata } from "next";
import { school } from "@/config/school";
import { pageMeta } from "@/lib/seo";
import { getAchievements, getAlbums, getNews, getTestimonials } from "@/lib/data";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { Stats } from "@/components/home/Stats";
import { AcademicExcellence } from "@/components/home/AcademicExcellence";
import { CampusShowcase } from "@/components/home/CampusShowcase";
import { BeyondClassroom } from "@/components/home/BeyondClassroom";
import { PrincipalSection } from "@/components/home/PrincipalMessage";
import { AdmissionsCta } from "@/components/home/AdmissionsCta";
import { Testimonials } from "@/components/home/Testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AchievementsBrowser } from "@/components/features/AchievementsBrowser";
import { NewsBrowser } from "@/components/features/NewsBrowser";
import { GalleryBrowser } from "@/components/features/Gallery";

export const metadata: Metadata = {
  ...pageMeta({
    title: `${school.name} — ${school.tagline}`,
    description: `${school.name} in ${school.location.city}: a ${school.board} school offering education from ${school.grades}. Admissions, academics, campus and student life.`,
    path: "/",
  }),
  title: { absolute: `${school.name} — ${school.tagline}` },
};

export default async function HomePage() {
  const [news, achievements, albums, testimonials] = await Promise.all([getNews(), getAchievements(), getAlbums(), getTestimonials()]);
  return (
    <>
      <Hero />
      <Introduction />
      <Stats />
      <AcademicExcellence />
      <CampusShowcase />
      <BeyondClassroom />
      <PrincipalSection />

      <section className="py-24 md:py-32" aria-labelledby="achievements-heading">
        <div className="container">
          <SectionHeading eyebrow="Student achievements" title="Recognition, earned." lede="Academic, sporting and cultural honours — every entry verified before it is published." action={{ href: "/student-life/achievements", label: "Achievements archive" }} />
          <AchievementsBrowser items={achievements} limit={6} />
        </div>
      </section>

      <section className="border-t border-line bg-white/40 py-24 md:py-32" aria-labelledby="news-heading">
        <div className="container">
          <SectionHeading eyebrow="News & events" title="Life at school, as it happens." action={{ href: "/news", label: "All news" }} />
          <NewsBrowser items={news} compact />
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="gallery-heading">
        <div className="container">
          <SectionHeading eyebrow="Campus gallery" title="Moments from the school year." action={{ href: "/gallery", label: "Full gallery" }} />
          <GalleryBrowser albums={albums} limit={9} showAlbums={false} />
        </div>
      </section>

      <AdmissionsCta />
      <Testimonials items={testimonials} />
    </>
  );
}
