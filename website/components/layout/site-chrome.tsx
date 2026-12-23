/**
 * Wraps pages in the shared site chrome (header, footer, back-to-top and WhatsApp buttons).
 *
 * @module
 */

import { type ReactElement } from "react";
import BackToTop from "./back-to-top";
import Footer from "./footer";
import Header from "./header";
import WhatsappFab from "./whatsapp-fab";

/** Wraps page content with the header, footer, back-to-top and WhatsApp buttons. */
export default function SiteChrome({ children }: { children: React.ReactNode }): ReactElement {
  return (
    <>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <BackToTop />
      <WhatsappFab />
    </>
  );
}
