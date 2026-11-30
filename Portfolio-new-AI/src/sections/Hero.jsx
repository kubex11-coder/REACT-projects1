import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { SplitHeading, Reveal, Magnetic } from "@/components/motion-kit";

const tags = [
  "Webové stránky", "E-shopy", "Webové aplikace", "Automatizace procesů",
  "Napojení systémů", "AI asistenti", "SEO a výkon", "Správa a podpora",
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <section id="top" ref={ref} className="relative pt-28 md:pt-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        {/* horní meta řádek */}
        <Reveal delay={0.5} y={12} className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
          <span className="flex items-center gap-2.5">
            <span className="ping-dot relative inline-block size-2 rounded-full bg-lime ring-1 ring-ink" />
            Přijímáme projekty na Q1
          </span>
          <span className="hidden sm:block">Digitální studio · Česká republika</span>
          <span>(2026)</span>
        </Reveal>

        <motion.div style={{ y: titleY }} className="relative mt-10 md:mt-16">
          <SplitHeading
            as="h1"
            delay={0.35}
            accentWords={["prodávají"]}
            lines={["Weby, které", "prodávají. Procesy,", "které běží samy."]}
            className="text-[clamp(2.9rem,10.4vw,10.5rem)] font-semibold leading-[0.9] tracking-[-0.045em]"
          />

          {/* rotující odznak, asymetricky vpravo */}
          <motion.div
            style={{ rotate: badgeRotate }}
            className="absolute -top-6 right-0 hidden size-36 lg:block xl:right-6"
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 120" className="spin-slow size-full">
              <defs>
                <path id="circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text className="fill-ink font-mono text-[10.5px] uppercase tracking-[0.2em]">
                <textPath href="#circle">Weby • Aplikace • Automatizace •</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 grid place-items-center text-3xl">✺</span>
          </motion.div>
        </motion.div>

        {/* spodní asymetrický řádek */}
        <div className="mt-12 grid items-end gap-10 md:mt-20 md:grid-cols-12">
          <Reveal delay={0.9} className="md:col-span-5 md:col-start-1">
            <p className="max-w-md text-lg leading-snug md:text-xl">
              Jsme <strong className="font-semibold">Kubex</strong>. Navrhujeme a stavíme rychlé weby,
              aplikace a automatizace, které firmám šetří čas a přivádějí zákazníky.
            </p>
          </Reveal>

          <Reveal delay={1.05} className="flex flex-wrap items-center gap-4 md:col-span-4 md:col-start-8">
            <Magnetic>
              <a
                href="#kontakt"
                className="group relative inline-flex items-center gap-3 overflow-hidden bg-ink px-7 py-4 text-paper"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-lime transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
                <span className="relative transition-colors duration-500 group-hover:text-ink">Začít projekt</span>
              </a>
            </Magnetic>
            <a href="#prace" className="group inline-flex items-center gap-2 py-4 text-sm underline decoration-1 underline-offset-8">
              Prohlédnout práci
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </Reveal>
        </div>
      </div>

      {/* marquee */}
      <div className="marquee mt-16 overflow-hidden border-y border-ink bg-lime py-4 md:mt-24" aria-hidden="true">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {tags.map((t) => (
                <span key={t + k} className="flex items-center text-2xl font-medium tracking-tight md:text-3xl">
                  <span className="px-6 md:px-9">{t}</span>
                  <span className="text-xl">✺</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
