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
  return `tel:${toInternational(display)}`;
}

/**
 * Converts a mobile number as written for humans (e.g. "0176 21421578") into a
 * WhatsApp chat link; wa.me expects the international number without "+".
 *
 * @param display - the mobile number as shown on the page
 * @returns the chat link, e.g. "https://wa.me/4917621421578"
 */
export function toWhatsAppHref(display: string): string {
  return `https://wa.me/${toInternational(display).replace("+", "")}`;
}

/**
 * Normalizes a German phone number to international format.
 *
 * @param display - the phone number as shown on the page
 * @returns the number with country code, e.g. "+4971536176767"
 */
function toInternational(display: string): string {
  const digits = display.replace(/[^\d+]/g, "");
  return digits.startsWith("+") ? digits : `${GERMANY_PREFIX}${digits.replace(/^0/, "")}`;
}
