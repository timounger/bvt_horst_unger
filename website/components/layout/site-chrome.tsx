/**
 * Wraps pages in the shared site chrome (header, footer, WhatsApp button).
 *
 * @module
 */

import { type ReactElement } from "react";
import Footer from "./footer";
import Header from "./header";
import WhatsappFab from "./whatsapp-fab";

/** Wraps page content with the header, footer and WhatsApp button. */
export default function SiteChrome({ children }: { children: React.ReactNode }): ReactElement {
  return (
    <>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <WhatsappFab />
    </>
  );
}
