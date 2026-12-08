import { Clock3, Download, FileText } from "lucide-react";
import { DOCUMENT_LABELS, type DocumentItem } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { EmptyState } from "@/components/ui/SampleBadge";
import { T } from "@/components/ui/Text";

export function DocumentsList({ items, grouped = false }: { items: DocumentItem[]; grouped?: boolean }) {
  if (!items.length) return <EmptyState title="No documents published yet" text="Documents uploaded by the school office will appear here." />;
  const groups = grouped ? Object.entries(DOCUMENT_LABELS).map(([k, label]) => ({ label, items: items.filter((d) => d.category === k) })).filter((g) => g.items.length) : [{ label: "", items }];
  return (
    <div className="space-y-14">
      {groups.map((g) => (
        <section key={g.label || "all"} aria-label={g.label || "Documents"}>
          {g.label && <h2 className="mb-6 text-display-sm" id={`docs-${g.label}`}>{g.label}</h2>}
          <ul className="divide-y divide-line border-y border-line">
            {g.items.map((d) => (
              <li key={d.id} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <FileText className="mt-0.5 h-6 w-6 shrink-0 text-accent" strokeWidth={1.25} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-brand-deep"><T>{d.title}</T></p>
                    <p className="text-xs text-ink-mute">{DOCUMENT_LABELS[d.category]}{d.date ? ` · ${fmtDate(d.date)}` : ""}</p>
                  </div>
                </div>
                {d.fileUrl ? (
                  <a href={d.fileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-[40px] shrink-0 !px-4 text-sm" download>
                    <Download className="h-4 w-4" /> Download <span className="sr-only">{d.title}</span>
                  </a>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-2 text-sm text-ink-mute" title="This document has not been uploaded yet">
                    <Clock3 className="h-4 w-4" aria-hidden="true" /> Awaiting upload
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
