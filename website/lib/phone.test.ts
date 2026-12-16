/**
 * Tests for the phone number helpers.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import { toTelHref } from "./phone";

describe("toTelHref", () => {
  it("converts a German landline with area code to an international tel link", () => {
    expect(toTelHref("07153 6176767")).toBe("tel:+4971536176767");
  });

  it("converts a German mobile number to an international tel link", () => {
    expect(toTelHref("0176 21421578")).toBe("tel:+4917621421578");
  });

  it("ignores slashes, dashes and brackets used for readability", () => {
    expect(toTelHref("07153/617-67(67)")).toBe("tel:+4971536176767");
  });

  it("keeps numbers that are already international", () => {
    expect(toTelHref("+49 7153 6176767")).toBe("tel:+4971536176767");
  });
});
