/**
 * Tests for the letterhead line helpers.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import { isHeaderLineVisible } from "./letterhead";

/** Bottom edge of the sticky header in viewport pixels. */
const HEADER_BOTTOM = 82;

describe("isHeaderLineVisible", () => {
  it("shows the line while the end of the vertical line is below the header", () => {
    expect(isHeaderLineVisible(500, HEADER_BOTTOM, 300)).toBe(true);
  });

  it("hides the line once the end of the vertical line has scrolled under the header", () => {
    expect(isHeaderLineVisible(60, HEADER_BOTTOM, 900)).toBe(false);
  });

  it("hides the line exactly when the end reaches the header bottom", () => {
    expect(isHeaderLineVisible(HEADER_BOTTOM, HEADER_BOTTOM, 600)).toBe(false);
  });

  it("shows the line at the page top of a page without a vertical line", () => {
    expect(isHeaderLineVisible(null, HEADER_BOTTOM, 0)).toBe(true);
  });

  it("hides the line on a page without a vertical line once scrolled past the header", () => {
    expect(isHeaderLineVisible(null, HEADER_BOTTOM, 200)).toBe(false);
  });
});
