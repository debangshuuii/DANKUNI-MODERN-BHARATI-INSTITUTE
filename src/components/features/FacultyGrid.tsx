"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { FacultyMember } from "@/lib/types";
import { Filters } from "@/components/ui/Filters";
import { Photo } from "@/components/ui/Photo";
import { EmptyState, SampleBadge } from "@/components/ui/SampleBadge";
import { T } from "@/components/ui/Text";

export function FacultyGrid({ items }: { items: FacultyMember[] }) {
  const depts = useMemo(() => Array.from(new Set(items.map((f) => f.department))), [items]);
  const [dept, setDept] = useState("all");
  const shown = items.filter((f) => dept === "all" || f.department === dept);
  if (!items.length) return <EmptyState title="Faculty profiles coming soon" text="Teacher profiles will be published here once approved by each teacher." />;
  return (
    <div>
      <div className="mb-8"><Filters label="Filter by department" options={[{ value: "all", label: "All departments" }, ...depts.map((d) => ({ value: d, label: d }))]} value={dept} onChange={setDept} /></div>
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((f) => (
          <li key={f.id}>
            <Link href={`/academics/faculty/${f.slug}`} className="group block">
              <div className="overflow-hidden">
                <Photo label={`Portrait — ${f.department} teacher`} src={f.photo} className="aspect-[4/5] w-full" caption={false} sizes="(min-width:1024px) 25vw, 50vw" imgClassName="transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent">{f.department}</p>
              <h3 className="mt-1 font-display text-xl"><span className="link-underline"><T>{f.name}</T></span></h3>
              <p className="text-sm text-ink-soft"><T>{f.designation}</T></p>
              <p className="mt-1 text-xs text-ink-mute"><T>{f.qualifications}</T></p>
              {f.placeholder && <SampleBadge className="mt-3" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
