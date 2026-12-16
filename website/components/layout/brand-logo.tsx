/**
 * Brand name of the office as shown in the header (text only, no logo image).
 *
 * @module
 */

import { SITE } from "@/lib/site-config";
import { type ReactElement } from "react";

/** Renders the brand name with the office description below it. */
export default function BrandLogo(): ReactElement {
  return (
    <span className="flex flex-col leading-tight">
      <span className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white">{SITE.shortName}</span>
      <span className="hidden text-xs text-neutral-500 dark:text-neutral-400 sm:block">
        Büro für Bau- und Vermessungstechnik
      </span>
    </span>
  );
}
