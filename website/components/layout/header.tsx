/**
 * Site header with the brand logo, primary navigation and a mobile menu.
 *
 * @module
 */
"use client";

import { Menu, X } from "lucide-react";
import { isHeaderLineVisible, LINE_END_ATTRIBUTE } from "@/lib/letterhead";
import { isHeaderCompact, pickActiveSection, scrollProgress } from "@/lib/motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactElement } from "react";
import ViewCounter from "../analytics/view-counter";
import ThemeToggle from "../theme/theme-toggle";
import BrandLogo from "./brand-logo";

/** Primary navigation links shown in the header (desktop and mobile menu). */
const navLinks = [
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/zur-person", label: "Zur Person" },
  { href: "#kontakt", label: "Kontakt" }, // footer, present on every page
];

/**
 * Page sections tracked for the active menu item, in document order, with the
 * menu link they belong to. The highlights have no menu item: while reading
 * them, "Leistungen" is no longer marked.
 */
const TRACKED_SECTIONS: { id: string; href: string | null }[] = [
  { id: "leistungen", href: "/#leistungen" },
  { id: "highlights", href: null },
  { id: "kontakt", href: "#kontakt" },
];
/** A section counts as current once its top passes this share of the viewport height. */
const ACTIVE_LINE_SHARE = 0.5;
/** Pixels of slack when detecting that the page is scrolled to its end. */
const BOTTOM_TOLERANCE_PX = 2;
/** Scroll distance after which the header shrinks to its compact height. */
const SHRINK_AFTER_PX = 24;

/**
 * Menu link to mark as current: the link of the section being read, otherwise
 * the link of the current page.
 *
 * @param pathname - Current route without base path.
 * @returns The href of the active link, or null.
 */
function findActiveHref(pathname: string): string | null {
  const sections = TRACKED_SECTIONS.flatMap(({ id }) => {
    const element = document.getElementById(id);
    return element ? [{ id, top: element.getBoundingClientRect().top }] : [];
  });
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_TOLERANCE_PX;
  const sectionId = pickActiveSection(sections, window.innerHeight * ACTIVE_LINE_SHARE, atBottom);
  const sectionHref = TRACKED_SECTIONS.find((s) => s.id === sectionId)?.href ?? null;
  const pageHref = navLinks.find((l) => l.href === pathname.replace(/\/$/, ""))?.href ?? null;
  return sectionHref ?? pageHref;
}

/**
 * Sticky site header with the brand name, primary navigation and theme toggle;
 * collapses into a toggleable mobile menu on small screens.
 */
export default function Header(): ReactElement {
  const [open, setOpen] = useState(false);
  const [lineVisible, setLineVisible] = useState(true);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  // On scroll: fade the bottom line once the vertical letterhead line is gone,
  // grow the progress bar and mark the menu item of the section being read
  useEffect(() => {
    let frame = 0;
    /** Reads the scroll position once and updates all scroll-driven parts of the header. */
    const update = (): void => {
      frame = 0;
      const lineEnd = document.querySelector(`[${LINE_END_ATTRIBUTE}]`);
      const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
      setLineVisible(
        isHeaderLineVisible(lineEnd ? lineEnd.getBoundingClientRect().bottom : null, headerBottom, window.scrollY),
      );
      setActiveHref(findActiveHref(pathname));
      setCompact(isHeaderCompact(window.scrollY, SHRINK_AFTER_PX));
      const progress = scrollProgress(window.scrollY, document.documentElement.scrollHeight, window.innerHeight);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    /** Batches scroll events to at most one update per frame. */
    const schedule = (): void => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <>
      {/* Keeps the page content below the fixed header at its full height (h-20 plus
        the 2px bottom line), so shrinking the header never shifts the content */}
      <div aria-hidden="true" className="h-[5.125rem]" />
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 border-b-2 transition-colors duration-300 ${lineVisible ? "border-accent" : "border-transparent"} bg-white/80 backdrop-blur dark:bg-neutral-950/80`}
      >
        {/* Scroll progress: thin red line along the top edge, grows with the page */}
        <span
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent"
        />
        <div
          className={`container-page flex items-center justify-between transition-[height] duration-300 motion-reduce:transition-none ${compact ? "h-14" : "h-20"}`}
        >
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="BVT Horst Unger Startseite">
              <BrandLogo compact={compact} />
            </Link>
            <ViewCounter className="text-xs text-neutral-400 dark:text-neutral-500" />
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={activeHref === l.href ? "true" : undefined}
                className="link-text text-sm text-neutral-600 hover:text-neutral-900 aria-[current]:text-neutral-900 dark:text-neutral-300 dark:hover:text-white dark:aria-[current]:text-white"
              >
                {l.label}
              </Link>
            ))}
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menü"
              aria-expanded={open}
              className="rounded-md p-2 text-neutral-700 dark:text-neutral-300"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-neutral-200 dark:border-neutral-800 md:hidden">
            <div className="container-page flex flex-col gap-3 py-4">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={activeHref === l.href ? "true" : undefined}
                  className="link-text py-1 text-neutral-700 hover:text-neutral-900 aria-[current]:text-neutral-900 dark:text-neutral-300 dark:hover:text-white dark:aria-[current]:text-white"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
