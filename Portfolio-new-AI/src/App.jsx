import { MotionConfig } from "motion/react";
import Header from "@/components/Header";
import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import Work from "@/sections/Work";
import Automation from "@/sections/Automation";
import Process from "@/sections/Process";
import Contact from "@/sections/Contact";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#obsah"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Přeskočit na obsah
      </a>
      <Header />
      <main id="obsah">
        <Hero />
        <Services />
        <Work />
        <Automation />
        <Process />
      </main>
      <Contact />
    </MotionConfig>
  );
}
