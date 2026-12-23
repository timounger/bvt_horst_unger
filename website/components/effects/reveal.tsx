/**
 * Wrapper that fades and slides its content in when it scrolls into view.
 *
 * @module
 */
"use client";

import { type ReactElement, type ReactNode } from "react";
import { useReveal } from "./use-reveal";

/** Props of the reveal wrapper. */
interface RevealProps {
  /** Content to reveal. */
  children: ReactNode;
  /** Extra classes for the wrapper, e.g. to stretch it in a grid. */
  className?: string;
  /** Delay of the entrance in milliseconds, to stagger cards in a row. */
  delayMs?: number;
}

/** Fades its content in and lifts it slightly once it scrolls into view. */
export default function Reveal({ children, className = "", delayMs = 0 }: RevealProps): ReactElement {
  const { ref, phase } = useReveal<HTMLDivElement>();
  const hidden = phase === "waiting";
  return (
    <div
      ref={ref}
      style={{ transitionDelay: hidden ? "0ms" : `${delayMs}ms` }}
      className={`transition duration-700 ease-out ${hidden ? "translate-y-6 opacity-0" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
