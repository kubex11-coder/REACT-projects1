import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SplitHeading, Reveal } from "@/components/motion-kit";

const steps = [
  { n: "01", t: "Poznáme vás", d: "Krátká konzultace. Pochopíme byznys, zákazníky a to, co vás dnes zdržuje." },
  { n: "02", t: "Navrhneme", d: "Struktura, design a plán. Klikací prototyp odsouhlasíte dřív, než se začne programovat." },
  { n: "03", t: "Postavíme", d: "Rychlý, přístupný kód a napojení systémů. Průběžné ukázky každý týden." },
  { n: "04", t: "Spustíme a rosteme", d: "Měříme výsledky, ladíme a přidáváme další automatizace podle reálných dat." },
];

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="postup" className="mx-auto max-w-[1500px] px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-8 md:grid-cols-12">
        <Reveal className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute md:col-span-3">
          (04) Jak pracujeme
        </Reveal>
        <SplitHeading
          lines={["Od nápadu k provozu", "ve čtyřech krocích."]}
          className="text-4xl font-semibold leading-[0.98] tracking-[-0.035em] md:col-span-9 md:text-7xl"
        />
      </div>

      <div ref={ref} className="relative mt-16 md:mt-24 md:grid md:grid-cols-12">
        {/* posuvná linka */}
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[calc(25%-1px)]" aria-hidden="true">
          <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-ink" />
        </div>

        <ol className="md:col-span-9 md:col-start-4">
          {steps.map((s) => (
            <li key={s.n} className="relative pb-16 pl-10 last:pb-0 md:pb-24 md:pl-16">
              <span className="absolute left-0 top-2 size-[15px] border border-ink bg-lime md:-left-[7px]" aria-hidden="true" />
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">Krok {s.n}</p>
                <h3 className="mt-2 text-4xl font-semibold tracking-[-0.035em] md:text-6xl">{s.t}</h3>
                <p className="mt-4 max-w-lg text-lg leading-snug text-mute">{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
