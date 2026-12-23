/**
 * Hook that keeps an element hidden until it scrolls into view.
 *
 * @module
 */
"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/** Reveal a little before the element is fully in view (bottom 10 % of the viewport). */
const ROOT_MARGIN = "0px 0px -10% 0px";

/**
 * Whether the visitor asked the system for reduced motion.
 *
 * @returns True if animations should be skipped.
 */
function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Reveal phase of an element: "static" if it never hides (in view at load,
 * reduced motion or before hydration), "waiting" while it waits below the fold,
 * "revealed" once it has scrolled into view.
 */
type RevealPhase = "static" | "waiting" | "revealed";

/** Element ref plus its reveal phase. */
interface RevealState<T extends Element> {
  /** Ref to attach to the element that should reveal. */
  ref: RefObject<T | null>;
  /** Current reveal phase. */
  phase: RevealPhase;
}

/**
 * Hides an element that starts below the fold and reveals it once it scrolls
 * into view. The server-rendered page shows everything, so content stays
 * visible without JavaScript; elements already in view at load never hide,
 * and reduced motion skips the effect entirely.
 *
 * @returns The ref to attach and the current reveal phase.
 */
export function useReveal<T extends Element>(): RevealState<T> {
  const ref = useRef<T>(null);
  const [phase, setPhase] = useState<RevealPhase>("static");

  useEffect(() => {
    const element = ref.current;
    let observer: IntersectionObserver | undefined;
    if (element && !prefersReducedMotion() && element.getBoundingClientRect().top >= window.innerHeight) {
      setPhase("waiting");
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setPhase("revealed");
            observer?.disconnect();
          }
        },
        { rootMargin: ROOT_MARGIN },
      );
      observer.observe(element);
    }
    return () => observer?.disconnect();
  }, []);

  return { ref, phase };
}
