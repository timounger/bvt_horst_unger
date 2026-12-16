/**
 * Wraps pages in the shared site chrome (background, header, footer).
 *
 * @module
 */

import { type ReactElement } from "react";
import AnimatedBackground from "./animated-background";
import Footer from "./footer";
import Header from "./header";

/** Wraps page content with the animated background, header and footer. */
export default function SiteChrome({ children }: { children: React.ReactNode }): ReactElement {
  return (
    <>
      <AnimatedBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </>
  );
}
