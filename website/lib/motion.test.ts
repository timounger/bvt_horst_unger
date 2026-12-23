/**
 * Tests for the scroll and motion helpers.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import { countUpValue, isHeaderCompact, parseCountUp, pickActiveSection, scrollProgress, tiltAngles } from "./motion";

describe("parseCountUp", () => {
  it("splits a leading number from the rest of the text", () => {
    expect(parseCountUp("25+ Jahre")).toEqual({ target: 25, rest: "+ Jahre" });
  });

  it("returns null for a value without a leading number", () => {
    expect(parseCountUp("Gutachter")).toBeNull();
  });
});

describe("countUpValue", () => {
  it("starts at zero", () => {
    expect(countUpValue(25, 0, 1200)).toBe(0);
  });

  it("ends exactly at the target and stays there", () => {
    expect(countUpValue(25, 1200, 1200)).toBe(25);
    expect(countUpValue(25, 5000, 1200)).toBe(25);
  });

  it("is past the linear midpoint halfway through (eases out)", () => {
    expect(countUpValue(100, 600, 1200)).toBeGreaterThan(50);
  });
});

describe("scrollProgress", () => {
  it("is zero at the top and one at the bottom", () => {
    expect(scrollProgress(0, 3000, 800)).toBe(0);
    expect(scrollProgress(2200, 3000, 800)).toBe(1);
  });

  it("is the scrolled share of the scrollable height", () => {
    expect(scrollProgress(1100, 3000, 800)).toBeCloseTo(0.5);
  });

  it("is zero on a page that cannot scroll", () => {
    expect(scrollProgress(0, 600, 800)).toBe(0);
  });
});

describe("pickActiveSection", () => {
  const sections = [
    { id: "leistungen", top: 300 },
    { id: "highlights", top: 900 },
    { id: "kontakt", top: 1500 },
  ];

  it("returns null while no section has reached the offset", () => {
    expect(pickActiveSection(sections, 200, false)).toBeNull();
  });

  it("returns the last section whose top has passed the offset", () => {
    expect(pickActiveSection(sections, 1000, false)).toBe("highlights");
  });

  it("returns the last section at the very bottom of the page", () => {
    expect(pickActiveSection(sections, 1000, true)).toBe("kontakt");
  });
});

describe("tiltAngles", () => {
  it("is flat with the pointer in the centre", () => {
    expect(tiltAngles(0.5, 0.5, 4)).toEqual({ rotateX: 0, rotateY: 0 });
  });

  it("tilts towards the pointer up to the maximum at the edges", () => {
    expect(tiltAngles(1, 0, 4)).toEqual({ rotateX: 4, rotateY: 4 });
    expect(tiltAngles(0, 1, 4)).toEqual({ rotateX: -4, rotateY: -4 });
  });
});

describe("isHeaderCompact", () => {
  it("keeps the full header at the top of the page", () => {
    expect(isHeaderCompact(0, 24)).toBe(false);
    expect(isHeaderCompact(24, 24)).toBe(false);
  });

  it("shrinks the header once scrolled past the threshold", () => {
    expect(isHeaderCompact(25, 24)).toBe(true);
  });
});
