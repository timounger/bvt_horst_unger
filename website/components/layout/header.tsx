/**
 * Site header with the brand logo, primary navigation and a mobile menu.
 *
 * @module
 */
"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState, type ReactElement } from "react";
import ViewCounter from "../analytics/view-counter";
import ThemeToggle from "../theme/theme-toggle";
import BrandLogo from "./brand-logo";

/** Primary navigation links shown in the header (desktop and mobile menu). */
const navLinks = [
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/zur-person", label: "Zur Person" },
  { href: "/#kontakt", label: "Kontakt" },
];

/**
 * Sticky site header with the logo, primary navigation, theme toggle and a
 * call-to-action; collapses into a toggleable mobile menu on small screens.
 */
export default function Header(): ReactElement {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="container-page flex h-20 items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="BVT Horst Unger Startseite">
            <BrandLogo />
          </Link>
          <ViewCounter className="text-xs text-slate-400 dark:text-slate-500" />
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
          <Link href="/#kontakt" className="btn-primary px-4 py-2 text-sm">
            Anfrage stellen
          </Link>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menü"
            aria-expanded={open}
            className="rounded-md p-2 text-slate-700 dark:text-slate-300"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 dark:border-slate-800 md:hidden">
          <div className="container-page flex flex-col gap-3 py-4">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-1 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/#kontakt" onClick={() => setOpen(false)} className="btn-primary mt-2">
              Anfrage stellen
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
