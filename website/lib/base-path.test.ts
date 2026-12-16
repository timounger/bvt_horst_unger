/**
 * Tests for the base path helper.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import { withBasePath } from "./base-path";

describe("withBasePath", () => {
  it("prefixes a root-relative path with the base path of a project page", () => {
    expect(withBasePath("/img/horst-unger.webp", "/bvt_horst_unger")).toBe("/bvt_horst_unger/img/horst-unger.webp");
  });

  it("leaves the path unchanged when the site is served from the domain root", () => {
    expect(withBasePath("/img/horst-unger.webp", "")).toBe("/img/horst-unger.webp");
  });
});
