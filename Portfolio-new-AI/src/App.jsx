import { MotionConfig } from "motion/react";
import Header from "@/components/Header";
import { Cursor, ScrollProgress } from "@/components/fx";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Work from "@/sections/Work";
import Services from "@/sections/Services";
import Pricing from "@/sections/Pricing";
import Blog from "@/sections/Blog";
import Contact from "@/sections/Contact";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Přeskočit na obsah
      </a>
      <ScrollProgress />
      <Cursor />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Services />
        <Pricing />
        <Blog />
        <Contact />
      </main>
    </MotionConfig>
  );
}
