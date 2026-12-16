/**
 * Landing page composing the home sections.
 *
 * @module
 */

import ContactSection from "@/components/home/contact-section";
import Hero from "@/components/home/hero";
import Highlights from "@/components/home/highlights";
import Services from "@/components/home/services";
import HashScroll from "@/components/util/hash-scroll";
import { type ReactElement } from "react";

/** Landing page: hero, services, qualifications and the contact section. */
export default function HomePage(): ReactElement {
  return (
    <>
      <HashScroll />
      <Hero />
      <Services />
      <Highlights />
      <ContactSection />
    </>
  );
}
