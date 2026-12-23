/**
 * Route template: remounts on every navigation and fades the other pages in. The home
 * page is left out, because its hero animates itself and the fade would briefly
 * hide the letterhead line above the header.
 *
 * @module
 */
"use client";

import { usePathname } from "next/navigation";
import { type ReactElement, type ReactNode } from "react";

/** Fades the page content in on navigation, except on the home page. */
export default function Template({ children }: { children: ReactNode }): ReactElement {
  const pathname = usePathname();
  return pathname === "/" ? <>{children}</> : <div className="motion-safe:animate-fade-in">{children}</div>;
}
