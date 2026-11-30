import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SplitHeading, Reveal } from "@/components/motion-kit";

const services = [
  {
    n: "01",
    title: "Weby a e-shopy",
    text: "Návrh i vývoj na míru. Rychlé, přístupné, připravené na SEO a konverze.",
    items: ["Firemní weby", "E-shopy", "Landing pages", "Redesign"],
  },
  {
    n: "02",
    title: "Webové aplikace",
    text: "Klientské zóny, rezervační systémy, interní nástroje a dashboardy přesně pro váš provoz.",
    items: ["Klientské portály", "Rezervace", "Admin rozhraní", "Dashboardy"],
  },
  {
    n: "03",
    title: "Automatizace",
    text: "Propojíme systémy a odstraníme ruční práci: faktury, poptávky, reporty i upomínky.",
    items: ["Napojení API", "Automatické reporty", "Zpracování poptávek", "AI asistenti"],
  },
  {
    n: "04",
    title: "Růst a správa",
    text: "Web po spuštění neživoříme. Měříme, ladíme výkon a postupně přidáváme, co funguje.",
    items: ["Měření a analytika", "Technické SEO", "Hosting a údržba", "A/B testy"],
  },
];

export default function Services() {
  const [active, setActive] = useState(null);

  return (
    <section id="sluzby" className="mx-auto max-w-[1500px] px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-8 md:grid-cols-12">
        <Reveal className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute md:col-span-3">
          (01) Co děláme
        </Reveal>
        <SplitHeading
          lines={["Čtyři věci, které", "děláme opravdu dobře."]}
          className="text-4xl font-semibold leading-[0.98] tracking-[-0.035em] md:col-span-9 md:text-7xl"
        />
      </div>

      <ul className="mt-16 border-t border-ink md:mt-24" onMouseLeave={() => setActive(null)}>
        {services.map((s, i) => (
          <motion.li
            key={s.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className="relative border-b border-ink"
          >
            {/* výplň při hoveru */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 origin-left bg-lime"
              initial={false}
              animate={{ scaleX: active === i ? 1 : 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            />
            <a href="#kontakt" className="relative grid items-start gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-12">
              <span className="font-mono text-sm md:col-span-1 md:pt-3">{s.n}</span>
              <h3 className="text-4xl font-semibold tracking-[-0.03em] md:col-span-5 md:text-6xl">
                <motion.span
                  className="inline-block"
                  animate={{ x: active === i ? 16 : 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  {s.title}
                </motion.span>
              </h3>
              <div className="md:col-span-4 md:pt-2">
                <p className="max-w-sm leading-snug">{s.text}</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-mute">
                  {s.items.map((it) => (
                    <li key={it}>/ {it}</li>
                  ))}
                </ul>
              </div>
              <ArrowUpRight
                className={`absolute right-0 top-8 size-8 transition-all duration-500 md:static md:col-span-2 md:ml-auto md:size-12 md:pt-1 ${
                  active === i ? "translate-x-1 -translate-y-1" : ""
                }`}
                strokeWidth={1.25}
              />
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
