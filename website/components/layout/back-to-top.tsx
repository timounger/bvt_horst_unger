/**
 * Floating button that scrolls back to the top of the page.
 *
 * @module
 */
"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState, type ReactElement } from "react";

/** Text of the button, also used as accessible name and tooltip. */
const LABEL = "Nach oben";

/**
 * Round button stacked above the WhatsApp button. It appears after one screen
 * height of scrolling and scrolls back to the top (smoothly, via the page's
 * scroll-behavior).
 */
export default function BackToTop(): ReactElement {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    /** Shows the button once the reader has scrolled past the first screen. */
    const update = (): void => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={LABEL}
      title={LABEL}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-[5.5rem] right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-neutral-900 text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-neutral-700 focus:outline-none focus:ring-4 focus:ring-neutral-400/50 active:scale-90 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 sm:bottom-24 sm:right-6 ${visible ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}
