/**
 * Number that counts up from zero when it scrolls into view.
 *
 * @module
 */
"use client";

import { countUpValue, parseCountUp } from "@/lib/motion";
import { useEffect, useState, type ReactElement } from "react";
import { useReveal } from "./use-reveal";

/** Duration of the count in milliseconds. */
const DURATION_MS = 1200;

/** Props of the count-up text. */
interface CountUpProps {
  /** Display value; only a leading number counts, e.g. "25+ Jahre". */
  value: string;
}

/**
 * Shows the value and, when it starts with a number, counts that number up
 * from zero as it scrolls into view. Without JavaScript, already visible at
 * load or with reduced motion it simply shows the final value.
 */
export default function CountUp({ value }: CountUpProps): ReactElement {
  const parts = parseCountUp(value);
  const target = parts?.target ?? null;
  const { ref, phase } = useReveal<HTMLSpanElement>();
  const [counted, setCounted] = useState(0);

  // Count up once the number has scrolled into view
  useEffect(() => {
    let frame = 0;
    if (target !== null && phase === "revealed") {
      const start = performance.now();
      /**
       * Advances the count by one animation frame until the target is reached.
       *
       * @param now - Timestamp of the frame.
       */
      const step = (now: number): void => {
        const next = countUpValue(target, now - start, DURATION_MS);
        setCounted(next);
        if (next < target) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(frame);
  }, [phase, target]);

  return <span ref={ref}>{parts && phase !== "static" ? `${counted}${parts.rest}` : value}</span>;
}
