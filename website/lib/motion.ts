/**
 * Pure helpers for the scroll and motion effects (count-up numbers, scroll
 * progress bar, active menu item, tilting image). Kept free of DOM access so
 * they can be unit tested.
 *
 * @module
 */

/** Exponent of the ease-out curve used for counting up. */
const EASE_OUT_POWER = 3;
/** Pointer position (0 to 1) of the element's centre. */
const CENTRE = 0.5;

/** Number to count up to plus the text that follows it. */
interface CountUpParts {
  /** Number at the start of the value, e.g. 25 in "25+ Jahre". */
  target: number;
  /** Text after the number, e.g. "+ Jahre". */
  rest: string;
}

/**
 * Splits a highlight value into a leading number and the text after it.
 *
 * @param value - Display value, e.g. "25+ Jahre".
 * @returns The number and the remaining text, or null if the value does not start with a number.
 */
export function parseCountUp(value: string): CountUpParts | null {
  const match = /^(\d+)(.*)$/s.exec(value);
  return match ? { target: Number(match[1]), rest: match[2] } : null;
}

/**
 * Value shown while counting up, easing out so it slows down near the end.
 *
 * @param target - Final number.
 * @param elapsedMs - Time since counting started.
 * @param durationMs - Total counting time.
 * @returns Whole number between 0 and the target.
 */
export function countUpValue(target: number, elapsedMs: number, durationMs: number): number {
  const progress = Math.min(elapsedMs / durationMs, 1);
  const eased = 1 - (1 - progress) ** EASE_OUT_POWER;
  return Math.round(target * eased);
}

/**
 * Share of the page that has been scrolled.
 *
 * @param scrollY - Current vertical scroll offset.
 * @param scrollHeight - Full height of the document.
 * @param viewportHeight - Height of the visible area.
 * @returns Value from 0 (top) to 1 (bottom); 0 if the page cannot scroll.
 */
export function scrollProgress(scrollY: number, scrollHeight: number, viewportHeight: number): number {
  const scrollable = scrollHeight - viewportHeight;
  return scrollable > 0 ? Math.min(Math.max(scrollY / scrollable, 0), 1) : 0;
}

/** Section of the page with its top edge in viewport pixels. */
interface SectionPosition {
  /** Element id of the section. */
  id: string;
  /** Viewport top of the section. */
  top: number;
}

/**
 * Section the reader is currently in: the last one, in document order, whose
 * top has scrolled past the offset line. At the very bottom of the page the
 * last section wins, because a short final section may never reach the line.
 *
 * @param sections - Sections in document order.
 * @param offset - Viewport line a section top must pass to count as current.
 * @param atBottom - Whether the page is scrolled to its end.
 * @returns Id of the current section, or null above the first one.
 */
export function pickActiveSection(sections: SectionPosition[], offset: number, atBottom: boolean): string | null {
  const passed = sections.filter((s) => s.top <= offset);
  const current = atBottom ? sections.at(-1) : passed.at(-1);
  return current?.id ?? null;
}

/** Rotation of a tilting element in degrees. */
interface TiltAngles {
  /** Rotation around the horizontal axis; positive tilts the top edge away. */
  rotateX: number;
  /** Rotation around the vertical axis; positive tilts the right edge away. */
  rotateY: number;
}

/**
 * Tilt of an element for a pointer position on it.
 *
 * @param relX - Pointer position from the left edge, 0 to 1.
 * @param relY - Pointer position from the top edge, 0 to 1.
 * @param maxDeg - Rotation at the edges in degrees.
 * @returns Rotation around both axes; flat with the pointer in the centre.
 */
export function tiltAngles(relX: number, relY: number, maxDeg: number): TiltAngles {
  return {
    rotateX: (CENTRE - relY) * 2 * maxDeg,
    rotateY: (relX - CENTRE) * 2 * maxDeg,
  };
}

/**
 * Whether the header should switch to its compact height.
 *
 * @param scrollY - Current vertical scroll offset.
 * @param thresholdPx - Scroll distance after which the header shrinks.
 * @returns True once the page is scrolled past the threshold.
 */
export function isHeaderCompact(scrollY: number, thresholdPx: number): boolean {
  return scrollY > thresholdPx;
}
