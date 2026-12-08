export function SampleBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center border border-dashed border-accent/70 bg-ivory/90 px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-brand ${className}`}
      title="Sample entry shown until real content is published through the admin dashboard"
    >
      Sample — replace via admin
    </span>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="border border-dashed border-line px-6 py-14 text-center">
      <p className="font-display text-xl text-brand-deep">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-ink-mute">{text}</p>
    </div>
  );
}
