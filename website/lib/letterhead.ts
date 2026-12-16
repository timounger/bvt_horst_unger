/**
 * Shared look of the red vertical letterhead line in the hero and the footer.
 *
 * @module
 */

/**
 * Red vertical line, centred in the 3rem gap left of the fourth column of a
 * five column grid (-left-[25px] is half of gap-12 plus half the line width).
 * Hero and footer use the same grid, so both lines sit on one axis.
 */
export const VERTICAL_LINE_CLASS = "pointer-events-none absolute -left-[25px] w-0.5 bg-accent";

/** Data attribute marking the element whose bottom edge ends the vertical line. */
export const LINE_END_ATTRIBUTE = "data-letterhead-end";

/**
 * Whether the header's horizontal line should show. It belongs to the cross
 * with the vertical line, so it fades out once the end of the vertical line
 * has scrolled under the header. Pages without a vertical line keep it only
 * at the very top.
 *
 * @param lineEndBottom - Viewport bottom of the vertical line's end, null if the page has none.
 * @param headerBottom - Viewport bottom of the sticky header.
 * @param scrollY - Current vertical scroll offset of the page.
 * @returns True while the horizontal line should be visible.
 */
export function isHeaderLineVisible(lineEndBottom: number | null, headerBottom: number, scrollY: number): boolean {
  return lineEndBottom === null ? scrollY < headerBottom : lineEndBottom > headerBottom;
}
