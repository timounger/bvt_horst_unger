/**
 * Site header with the brand logo, primary navigation and a mobile menu.
 *
 * @module
 */
"use client";

import { Menu, X } from "lucide-react";
import { isHeaderLineVisible, LINE_END_ATTRIBUTE } from "@/lib/letterhead";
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
 * Sticky site header with the brand name, primary navigation and theme toggle;
 * collapses into a toggleable mobile menu on small screens.
 */
export default function Header(): ReactElement {
  const [open, setOpen] = useState(false);
  const [lineVisible, setLineVisible] = useState(true);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Fade the bottom line out once the vertical letterhead line has scrolled away
  useEffect(() => {
    const update = (): void => {
      const lineEnd = document.querySelector(`[${LINE_END_ATTRIBUTE}]`);
      const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
      setLineVisible(
        isHeaderLineVisible(lineEnd ? lineEnd.getBoundingClientRect().bottom : null, headerBottom, window.scrollY),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b-2 transition-colors duration-300 ${lineVisible ? "border-accent" : "border-transparent"} bg-white/80 backdrop-blur dark:bg-neutral-950/80`}
    >
      <div className="container-page flex h-20 items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="BVT Horst Unger Startseite">
            <BrandLogo />
          </Link>
          <ViewCounter className="text-xs text-neutral-400 dark:text-neutral-500" />
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="link-text text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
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
                className="link-text py-1 text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
