"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, Maximize2, X } from "lucide-react";
import type { GalleryAlbum, GalleryImage } from "@/lib/types";
import { Filters } from "@/components/ui/Filters";
import { Photo } from "@/components/ui/Photo";
import { EmptyState } from "@/components/ui/SampleBadge";

type Item = GalleryImage & { album: string; albumSlug: string; category: string };

const aspectClass = (a?: string) => (a === "portrait" ? "aspect-[3/4]" : a === "square" ? "aspect-square" : "aspect-[4/3]");

export function Lightbox({ items, index, onClose, onIndex }: { items: Item[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef<number | null>(null);
  const item = items[index];
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>("button");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      prevFocus?.focus();
    };
  }, [onClose, prev, next]);

  const toggleFullscreen = () => {
    if (!ref.current) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else ref.current.requestFullscreen?.().catch(() => {});
  };

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${item.caption}`}
      className="fixed inset-0 z-[90] flex flex-col bg-brand-deep/[0.97] text-ivory"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        touch.current = null;
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="truncate text-sm text-ivory/70"><span className="text-accent">{item.album}</span> · {index + 1} / {items.length}</p>
        <div className="flex gap-1">
          <button onClick={toggleFullscreen} className="grid h-11 w-11 place-items-center text-ivory/80 hover:text-accent" aria-label="Toggle full screen">
            <Maximize2 className="h-5 w-5" />
          </button>
          <button ref={closeRef} onClick={onClose} className="grid h-11 w-11 place-items-center text-ivory/80 hover:text-accent" aria-label="Close image viewer">
            <X className="h-6 w-6" />
          </button>
        </div>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <AnimatePresence mode="wait">
          <motion.div key={item.id} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="relative h-full max-h-[78vh] w-full max-w-6xl">
            <Photo label={item.caption} src={item.src} className="h-full w-full" sizes="100vw" imgClassName="!object-contain" caption={!item.src} />
          </motion.div>
        </AnimatePresence>
        <button onClick={prev} className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 bg-brand-deep/50 hover:border-accent hover:text-accent sm:left-6" aria-label="Previous image">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button onClick={next} className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 bg-brand-deep/50 hover:border-accent hover:text-accent sm:right-6" aria-label="Next image">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
      <p className="px-6 py-5 text-center font-display text-lg text-ivory/90">{item.caption}</p>
    </motion.div>
  );
}

export function Masonry({ items, onOpen }: { items: Item[]; onOpen: (i: number) => void }) {
  return (
    <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
      {items.map((img, i) => (
        <motion.li layout key={img.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="break-inside-avoid">
          <button onClick={() => onOpen(i)} className="group relative block w-full overflow-hidden text-left" aria-label={`Open image: ${img.caption}`}>
            <Photo label={img.caption} src={img.src} className={`${aspectClass(img.aspect)} w-full`} caption={false} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
            <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="text-sm font-medium text-ivory">{img.caption}</span>
              <Expand className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            </span>
          </button>
        </motion.li>
      ))}
    </ul>
  );
}

export function flatten(albums: GalleryAlbum[]): Item[] {
  return albums.flatMap((a) => a.images.map((img) => ({ ...img, album: a.title, albumSlug: a.slug, category: a.category })));
}

export function GalleryBrowser({ albums, limit, showAlbums = true }: { albums: GalleryAlbum[]; limit?: number; showAlbums?: boolean }) {
  const all = useMemo(() => flatten(albums), [albums]);
  const categories = useMemo(() => Array.from(new Set(albums.map((a) => a.category))), [albums]);
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const filtered = useMemo(() => {
    const f = all.filter((i) => cat === "all" || i.category === cat);
    // In preview mode, interleave albums so the grid shows variety.
    if (limit && cat === "all") {
      const byAlbum = albums.map((a) => f.filter((i) => i.albumSlug === a.slug));
      const mixed: Item[] = [];
      for (let r = 0; mixed.length < limit && r < 20; r++) byAlbum.forEach((list) => list[r] && mixed.length < limit && mixed.push(list[r]));
      return mixed;
    }
    return limit ? f.slice(0, limit) : f;
  }, [all, cat, limit, albums]);

  if (!all.length) return <EmptyState title="No photographs published yet" text="Albums uploaded through the admin dashboard will appear here." />;

  return (
    <div>
      <div className="mb-8">
        <Filters label="Filter gallery" options={[{ value: "all", label: "All" }, ...categories.map((c) => ({ value: c, label: c }))]} value={cat} onChange={setCat} />
      </div>
      <Masonry items={filtered} onOpen={setOpen} />
      <AnimatePresence>{open !== null && <Lightbox items={filtered} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}</AnimatePresence>
      {showAlbums && !limit && (
        <div className="mt-24">
          <p className="eyebrow">Event albums</p>
          <h2 className="mt-4 text-display-md">Browse by album</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {albums.map((a) => (
              <li key={a.id}>
                <Link href={`/gallery/${a.slug}`} className="group block">
                  <div className="relative overflow-hidden">
                    <Photo label={a.images[0]?.caption ?? a.title} src={a.images[0]?.src} className="aspect-[4/3] w-full" caption={false} sizes="(min-width:1024px) 25vw, 50vw" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute bottom-3 right-3 bg-ivory/90 px-2 py-1 text-xs font-semibold text-brand">{a.images.length} photos</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl"><span className="link-underline">{a.title}</span></h3>
                  <p className="mt-1 text-sm text-ink-mute">{a.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {limit && (
        <div className="mt-10">
          <Link href="/gallery" className="btn btn-ghost">Open the full gallery <ArrowRight className="arrow h-4 w-4" /></Link>
        </div>
      )}
    </div>
  );
}

export function AlbumViewer({ album }: { album: GalleryAlbum }) {
  const items = useMemo(() => flatten([album]), [album]);
  const [open, setOpen] = useState<number | null>(null);
  if (!items.length) return <EmptyState title="This album is empty" text="Photographs will appear once uploaded." />;
  return (
    <>
      <Masonry items={items} onOpen={setOpen} />
      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}</AnimatePresence>
    </>
  );
}
