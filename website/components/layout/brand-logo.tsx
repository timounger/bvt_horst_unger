/**
 * Brand mark of the office: icon tile plus name and claim.
 *
 * @module
 */

import { SITE } from "@/lib/site-config";
import { DraftingCompass } from "lucide-react";
import { type ReactElement } from "react";

/** Renders the logo: a drafting compass tile next to the brand name and claim. */
export default function BrandLogo(): ReactElement {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm dark:bg-brand-600">
        <DraftingCompass size={26} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">{SITE.shortName}</span>
        <span className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
          Büro für Bau- und Vermessungstechnik
        </span>
      </span>
    </span>
  );
}
