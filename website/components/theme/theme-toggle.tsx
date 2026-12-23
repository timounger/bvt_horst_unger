/**
 * Button that toggles between light and dark theme.
 *
 * @module
 */
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { type ReactElement } from "react";
import { flushSync } from "react-dom";
import { useMounted } from "@/components/util/use-mounted";

/**
 * Button that toggles between light and dark theme. Renders a static
 * placeholder before mount to avoid a hydration mismatch, then reflects the
 * resolved theme.
 */
export default function ThemeToggle(): ReactElement {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Theme wechseln"
        className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
      >
        <Sun size={20} />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  /**
   * Switches the theme. Where the browser supports view transitions the old
   * and new colors cross-fade; flushSync applies the new theme inside the
   * transition so the browser captures the right after-state.
   */
  const toggle = (): void => {
    const next = isDark ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduceMotion) {
      document.startViewTransition(() => flushSync(() => setTheme(next)));
    } else {
      setTheme(next);
    }
  };
  const label = isDark ? "Dunkel - auf Hell umschalten" : "Hell - auf Dunkel umschalten";

  return (
    <button
      type="button"
      onClick={toggle}
      title={label}
      aria-label={label}
      className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
    >
      {isDark ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
}
