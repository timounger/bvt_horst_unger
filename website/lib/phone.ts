/**
 * Helpers for turning human-readable phone numbers into dialable links.
 *
 * @module
 */

/** International dialing prefix for Germany. */
const GERMANY_PREFIX = "+49";

/**
 * Converts a phone number as written for humans (e.g. "07153 6176767") into a
 * `tel:` link in international format, so it works from any phone.
 *
 * @param display - the phone number as shown on the page
 * @returns the `tel:` link, e.g. "tel:+4971536176767"
 */
export function toTelHref(display: string): string {
  const digits = display.replace(/[^\d+]/g, "");
  const international = digits.startsWith("+") ? digits : `${GERMANY_PREFIX}${digits.replace(/^0/, "")}`;
  return `tel:${international}`;
}
