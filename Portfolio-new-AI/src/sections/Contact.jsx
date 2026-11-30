import { ArrowUpRight } from "lucide-react";
import { SplitHeading, Reveal, Magnetic } from "@/components/motion-kit";

export default function Contact() {
  return (
    <footer id="kontakt" className="bg-lime text-ink">
      <div className="mx-auto max-w-[1500px] px-5 pb-8 pt-24 md:px-10 md:pt-36">
        <Reveal className="font-mono text-[11px] uppercase tracking-[0.14em]">(05) Kontakt</Reveal>

        <SplitHeading
          lines={["Pojďme postavit", "něco dobrého."]}
          className="mt-6 text-[clamp(3rem,11vw,11rem)] font-semibold leading-[0.88] tracking-[-0.05em]"
        />

        <div className="mt-14 grid items-end gap-10 md:mt-24 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="max-w-sm text-lg leading-snug">
              Popište nám, co potřebujete. Ozveme se do 24 hodin s nezávaznou představou
              řešení a odhadem.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 md:col-start-8">
            <Magnetic>
              <a
                href="mailto:ahoj@kubex.cz"
                className="group inline-flex items-center gap-4 bg-ink px-7 py-5 text-xl text-paper transition-colors duration-300 hover:bg-paper hover:text-ink md:text-3xl"
              >
                ahoj@kubex.cz
                <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 md:size-8" />
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-ink pt-6 font-mono text-[11px] uppercase tracking-[0.14em] md:mt-36 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Kubex. Všechna práva vyhrazena.</span>
          <nav aria-label="Odkazy v patičce" className="flex gap-6">
            <a href="#" className="underline-offset-4 hover:underline">LinkedIn</a>
            <a href="#" className="underline-offset-4 hover:underline">Instagram</a>
            <a href="#top" className="underline-offset-4 hover:underline">Nahoru ↑</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
