/**
 * Wrapper that tilts its content slightly towards the mouse pointer.
 *
 * @module
 */
"use client";

import { tiltAngles } from "@/lib/motion";
import { useEffect, useRef, type PointerEvent, type ReactElement, type ReactNode } from "react";

/** Rotation at the edges in degrees; kept small so the tilt stays subtle. */
const MAX_TILT_DEG = 4;
/** Depth of the 3D effect in pixels; larger is flatter. */
const PERSPECTIVE_PX = 900;
/** Only for a real mouse on a desktop, and never with reduced motion. */
const TILT_MEDIA = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Props of the tilt wrapper. */
interface TiltProps {
  /** Content to tilt, typically one image. */
  children: ReactNode;
  /** Extra classes for the wrapper. */
  className?: string;
}

/** Tilts its content towards the pointer and back to flat when the pointer leaves. */
export default function Tilt({ children, className = "" }: TiltProps): ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useRef(false);

  useEffect(() => {
    enabled.current = window.matchMedia(TILT_MEDIA).matches;
  }, []);

  /**
   * Rotates the wrapper according to the pointer position on it.
   *
   * @param event - Pointer move on the wrapper.
   */
  const onPointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    const element = ref.current;
    if (enabled.current && element) {
      const rect = element.getBoundingClientRect();
      const { rotateX, rotateY } = tiltAngles(
        (event.clientX - rect.left) / rect.width,
        (event.clientY - rect.top) / rect.height,
        MAX_TILT_DEG,
      );
      element.style.transform = `perspective(${PERSPECTIVE_PX}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
  };

  /** Returns the wrapper to flat. */
  const onPointerLeave = (): void => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
