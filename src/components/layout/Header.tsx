"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Search, X, UserRound, Megaphone } from "lucide-react";
import { mainNav, utilityNav, type NavItem } from "@/content/navigation";
import { school } from "@/config/school";
import type { Announcement } from "@/lib/types";
import { Crest } from "@/components/ui/Crest";
import { Photo } from "@/components/ui/Photo";
import { T } from "@/components/ui/Text";
import { SearchPalette } from "./SearchPalette";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

/* ───────────────────────── Announcement bar ───────────────────────── */
function AnnouncementBar({ items }: { items: Announcement[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (items.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, [items.length]);
  const current = items[i];
  return (
    <div className="relative z-50 bg-brand-deep text-ivory/85">
      <div className="container flex h-10 items-center justify-between gap-6 text-[0.8rem]">
        <div className="flex min-w-0 flex-1 items-center gap-3" aria-live="polite">
          <Megaphone className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
          {current ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="min-w-0 truncate"
              >
                {current.href ? (
                  <Link href={current.href} className="hover:text-ivory">
                    <T>{current.text}</T>
                    <span className="ml-2 text-accent" aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <T>{current.text}</T>
                )}
              </motion.div>
            </AnimatePresence>
          ) : (
            <span>Welcome to <T>{school.name}</T></span>
          )}
        </div>
        <nav aria-label="Utility" className="hidden items-center gap-5 lg:flex">
          {utilityNav.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap text-ivory/70 transition-colors hover:text-ivory">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

/* ───────────────────────── Mega menu panel ───────────────────────── */
function MegaPanel({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full border-t border-line bg-ivory shadow-lift"
    >
      <div className="container grid grid-cols-12 gap-10 py-10">
        <div className="col-span-3">
          <p className="eyebrow">{item.label}</p>
          <Link href={item.href} onClick={onNavigate} className="group mt-4 block font-display text-3xl leading-tight text-brand-deep">
            <span className="link-underline">Explore {item.label}</span>
            <ArrowRight className="ml-2 inline h-5 w-5 text-accent transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className={`${item.feature ? "col-span-6" : "col-span-9"} grid gap-8`} style={{ gridTemplateColumns: `repeat(${item.groups!.length}, minmax(0,1fr))` }}>
          {item.groups!.map((g) => (
            <div key={g.title}>
              <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">{g.title}</p>
              <ul className="space-y-1">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={onNavigate} className="group flex items-baseline gap-2 py-1.5 text-[0.95rem] text-ink transition-colors hover:text-brand">
                      <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                      <span>
                        {l.label}
                        {l.description && <span className="block text-xs text-ink-mute">{l.description}</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {item.feature && (
          <Link href={item.feature.href} onClick={onNavigate} className="group col-span-3 block overflow-hidden border border-line bg-white">
            <Photo label={item.feature.photo} className="aspect-[16/10]" caption={false} sizes="320px" imgClassName="transition-transform duration-700 group-hover:scale-105" />
            <div className="p-5">
              <p className="font-display text-lg text-brand-deep"><T>{item.feature.title}</T></p>
              <p className="mt-1 text-sm text-ink-soft"><T>{item.feature.text}</T></p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                {item.feature.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </p>
            </div>
          </Link>
        )}
      </div>
    </motion.div>
  );
}

/* ───────────────────────── Mobile drawer ───────────────────────── */
function MobileDrawer({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button aria-label="Close menu" className="absolute inset-0 bg-brand-deep/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory"
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <Link href="/" onClick={onClose} className="flex items-center gap-3">
                <Crest className="h-9 w-9" />
                <span className="font-display text-lg text-brand-deep"><T>{school.shortName}</T></span>
              </Link>
              <button ref={closeRef} onClick={onClose} className="grid h-11 w-11 place-items-center text-brand-deep" aria-label="Close menu">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
              <ul>
                {mainNav.map((item) => (
                  <li key={item.href} className="border-b border-line/70">
                    {item.groups ? (
                      <>
                        <button
                          onClick={() => setExpanded((e) => (e === item.href ? null : item.href))}
                          aria-expanded={expanded === item.href}
                          className={`flex w-full items-center justify-between py-4 text-left font-display text-xl ${isActive(pathname, item.href) ? "text-brand" : "text-brand-deep"}`}
                        >
                          {item.label}
                          <ChevronDown className={`h-5 w-5 text-accent transition-transform duration-300 ${expanded === item.href ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {expanded === item.href && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              {[{ label: `${item.label} — overview`, href: item.href }, ...item.groups.flatMap((g) => g.links)]
                                .filter((l, i, arr) => arr.findIndex((x) => x.href === l.href) === i)
                                .map((l) => (
                                  <li key={l.href}>
                                    <Link
                                      href={l.href}
                                      onClick={onClose}
                                      aria-current={pathname === l.href ? "page" : undefined}
                                      className={`block py-2.5 pl-3 text-[0.98rem] ${pathname === l.href ? "border-l-2 border-accent font-semibold text-brand" : "text-ink-soft"}`}
                                    >
                                      {l.label}
                                    </Link>
                                  </li>
                                ))}
                              <li className="h-3" />
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link href={item.href} onClick={onClose} aria-current={pathname === item.href ? "page" : undefined} className={`block py-4 font-display text-xl ${isActive(pathname, item.href) ? "text-brand" : "text-brand-deep"}`}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                {utilityNav.map((l) => (
                  <Link key={l.href} href={l.href} onClick={onClose} className="py-1 text-ink-soft hover:text-brand">
                    {l.label}
                  </Link>
                ))}
              </div>
            </nav>
            <div className="border-t border-line p-5">
              <Link href="/admissions/enquiry" onClick={onClose} className="btn btn-primary w-full">
                Admission Enquiry <ArrowRight className="arrow h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────────────────── Header ───────────────────────── */
export function Header({ announcements }: { announcements: Announcement[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 84);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openWithDelay = (href: string | null) => {
    clearTimeout(closeTimer.current);
    if (href) setOpenMenu(href);
    else closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };
  const closeAll = useCallback(() => setOpenMenu(null), []);
  const closeDrawer = useCallback(() => setDrawer(false), []);

  const desktopNav = mainNav.filter((i) => i.href !== "/");
  const openItem = desktopNav.find((i) => i.href === openMenu && i.groups);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-brand focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <AnnouncementBar items={announcements} />
      <header
        className={`sticky top-0 z-40 border-b lg:top-[-84px] transition-[background-color,box-shadow,border-color] duration-500 ${scrolled ? "border-line bg-ivory/95 shadow-soft backdrop-blur-md" : "border-transparent bg-ivory"}`}
        onMouseLeave={() => openWithDelay(null)}
      >
        {/* Row 1 — identity. On desktop the header sticks at -84px so this row scrolls away without layout shift. */}
        <div className="container flex h-16 items-center justify-between gap-4 lg:h-[84px]">
          <Link href="/" className="group flex min-w-0 items-center gap-3.5" aria-label={`${school.name} — home`}>
            <Crest className="h-10 w-10 shrink-0 lg:h-12 lg:w-12" />
            <span className="min-w-0">
              <span className="block truncate font-display text-[1.15rem] leading-tight text-brand-deep lg:text-[1.45rem]">
                <T>{school.name}</T>
              </span>
              <span className="hidden truncate text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ink-mute sm:block">
                <T>{`Est. ${school.established} · ${school.location.city}`}</T>
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <button onClick={() => setSearchOpen(true)} className="grid h-11 w-11 place-items-center text-brand-deep transition-colors hover:text-accent" aria-label="Search the website">
              <Search className="h-5 w-5" />
            </button>
            <Link href="/parent-portal" className="hidden items-center gap-2 px-3 py-2 text-sm font-semibold text-brand-deep hover:text-brand md:inline-flex">
              <UserRound className="h-4 w-4 text-accent" /> Parent Portal
            </Link>
            <Link href="/admissions/enquiry" className="btn btn-primary hidden !min-h-[44px] sm:inline-flex">
              Admission Enquiry <ArrowRight className="arrow h-4 w-4" />
            </Link>
            <button onClick={() => setDrawer(true)} className="grid h-11 w-11 place-items-center text-brand-deep lg:hidden" aria-label="Open menu" aria-expanded={drawer}>
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Row 2 — primary navigation (desktop) */}
        <div className="relative hidden border-t border-line lg:block">
          <div className="container flex h-14 items-center justify-between gap-6">
            <Link href="/" aria-label="Home" className={`flex items-center transition-all duration-500 ${scrolled ? "w-10 opacity-100" : "w-0 overflow-hidden opacity-0"}`} tabIndex={scrolled ? 0 : -1}>
              <Crest className="h-9 w-9 shrink-0" />
            </Link>
            <nav aria-label="Main" className="flex flex-1 items-center justify-center xl:justify-start">
              <ul className="flex items-center">
                {desktopNav.map((item) => {
                  const active = isActive(pathname, item.href);
                  const open = openMenu === item.href;
                  return (
                    <li key={item.href} className="relative flex items-center" onMouseEnter={() => openWithDelay(item.groups ? item.href : null)}>
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={`relative px-2.5 py-4 text-[0.88rem] font-semibold tracking-[0.01em] transition-colors xl:px-3.5 ${active || open ? "text-brand" : "text-ink-soft hover:text-brand"}`}
                      >
                        {item.label}
                        <span className={`absolute inset-x-2.5 bottom-2.5 h-[2px] origin-left bg-accent transition-transform duration-500 ease-out xl:inset-x-3.5 ${active ? "scale-x-100" : "scale-x-0"}`} aria-hidden="true" />
                      </Link>
                      {item.groups && (
                        <button
                          className="-ml-2 grid h-8 w-6 place-items-center text-ink-mute hover:text-brand"
                          aria-label={`${item.label} submenu`}
                          aria-expanded={open}
                          onClick={() => setOpenMenu(open ? null : item.href)}
                        >
                          <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
            <Link href="/admissions/enquiry" className={`btn btn-primary !min-h-[40px] !px-4 text-sm transition-all duration-500 ${scrolled ? "opacity-100" : "pointer-events-none w-0 !px-0 opacity-0"}`} tabIndex={scrolled ? 0 : -1}>
              Enquire
            </Link>
          </div>
          <AnimatePresence>{openItem && <MegaPanel key={openItem.href} item={openItem} onNavigate={closeAll} />}</AnimatePresence>
        </div>
      </header>
      <MobileDrawer open={drawer} onClose={closeDrawer} pathname={pathname} />
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
