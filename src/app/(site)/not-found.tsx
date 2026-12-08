import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-5 text-display-lg">This page could not be found.</h1>
      <p className="mt-4 max-w-lg text-lede text-ink-soft">The page may have moved. Try the search, or start from one of these.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Home <ArrowRight className="arrow h-4 w-4" /></Link>
        <Link href="/admissions" className="btn btn-ghost">Admissions</Link>
        <Link href="/search" className="btn btn-ghost">Search</Link>
      </div>
    </section>
  );
}
