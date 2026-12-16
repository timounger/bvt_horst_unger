/**
 * Landing page composing the home sections.
 *
 * @module
 */

import Hero from "@/components/home/hero";
import Highlights from "@/components/home/highlights";
import Services from "@/components/home/services";
import HashScroll from "@/components/util/hash-scroll";
import { type ReactElement } from "react";

/** Landing page: hero, services and qualifications (contact details are in the footer). */
export default function HomePage(): ReactElement {
  return (
    <>
      <HashScroll />
      <Hero />
      <Services />
      <Highlights />
    </>
  );
}
