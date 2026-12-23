/**
 * Brand name of the office as shown in the header (text only, no logo image).
 *
 * @module
 */

import { SITE } from "@/lib/site-config";
import { type ReactElement } from "react";

/** Props of the brand name. */
interface BrandLogoProps {
  /** Smaller variant without the description, for the shrunken header. */
  compact?: boolean;
}

/** Renders the brand name with the office description below it. */
export default function BrandLogo({ compact = false }: BrandLogoProps): ReactElement {
  return (
    <span className="flex flex-col leading-tight">
      <span
        className={`font-bold tracking-tight text-neutral-900 transition-all duration-300 motion-reduce:transition-none dark:text-white ${compact ? "text-base" : "text-lg"}`}
      >
        {SITE.shortName}
      </span>
      <span
        className={`hidden overflow-hidden text-xs text-neutral-500 transition-all duration-300 motion-reduce:transition-none dark:text-neutral-400 sm:block ${compact ? "max-h-0 opacity-0" : "max-h-4 opacity-100"}`}
      >
        Büro für Bau- und Vermessungstechnik
      </span>
    </span>
  );
}
