"use client";

import { useRef } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Designs from "@/components/Designs";
import About from "@/components/About";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function Home() {
  const contactRef = useRef<HTMLElement>(null);

  const onConsult = () => scrollToId("contact");
  const onWork = () => scrollToId("work");

  return (
    <main>
      <Nav onConsult={onConsult} />
      <Hero onConsult={onConsult} onWork={onWork} />
      <Services onConsult={onConsult} />
      <Work onConsult={onConsult} />
      <Designs />
      <About onConsult={onConsult} />
      <Faq />
      <CtaBand onConsult={onConsult} />
      <Contact ref={contactRef} />
      <Footer onConsult={onConsult} />
    </main>
  );
}
