"use client";

export function Filters<T extends string>({
  options, value, onChange, label,
}: { options: { value: T; label: string; count?: number }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={`shrink-0 border px-4 py-2 text-sm font-medium transition-all duration-300 ${value === o.value ? "border-brand bg-brand text-ivory" : "border-line text-ink-soft hover:border-brand/50 hover:text-brand-deep"}`}
        >
          {o.label}
          {o.count !== undefined && <span className={`ml-2 text-xs ${value === o.value ? "text-accent-soft" : "text-ink-mute"}`}>{o.count}</span>}
        </button>
      ))}
    </div>
  );
}
