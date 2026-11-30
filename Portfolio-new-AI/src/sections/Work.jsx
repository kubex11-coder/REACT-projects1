import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SplitHeading, Reveal } from "@/components/motion-kit";

/* UKÁZKOVÉ projekty – nahradit reálnými referencemi a screenshoty. */
const projects = [
  {
    n: "01",
    name: "Nordhaus",
    type: "Web + rezervační systém",
    year: "2026",
    metric: "+212 % online rezervací",
    bg: "bg-ink text-paper",
    tone: "dark",
    align: "md:col-span-11",
  },
  {
    n: "02",
    name: "Pekárna Zrno",
    type: "E-shop + napojení na sklad",
    year: "2025",
    metric: "−9 h ruční práce týdně",
    bg: "bg-lime text-ink",
    tone: "lime",
    align: "md:col-span-10 md:col-start-3",
  },
  {
    n: "03",
    name: "Lumen Advisory",
    type: "Firemní web + automatizace leadů",
    year: "2025",
    metric: "3× rychlejší odpověď klientům",
    bg: "bg-[#e1ded1] text-ink",
    tone: "sand",
    align: "md:col-span-11",
  },
];

/** Stylizovaný „screenshot“ složený z bloků, dokud nejsou reálné obrázky. */
function MockScreen({ tone, name }) {
  const dark = tone === "dark";
  const line = dark ? "bg-paper" : "bg-ink";
  return (
    <div
      className={`aspect-[16/10] w-full overflow-hidden border ${
        dark ? "border-paper/30 bg-[#161614]" : "border-ink bg-paper"
      }`}
    >
      <div className={`flex items-center gap-1.5 border-b px-3 py-2 ${dark ? "border-paper/20" : "border-ink/30"}`}>
        {[0, 1, 2].map((d) => (
          <span key={d} className={`size-2 rounded-full ${line} opacity-60`} />
        ))}
        <span className="ml-3 h-3 flex-1 max-w-48 border border-current opacity-30" />
      </div>
      <div className="grid h-[calc(100%-2.1rem)] grid-cols-12 gap-3 p-4 md:p-6">
        <div className="col-span-7 flex flex-col justify-between">
          <div>
            <div className={`mb-3 h-2 w-16 ${line} opacity-50`} />
            <p className={`text-[clamp(1.4rem,4.2vw,3.8rem)] font-semibold leading-[0.92] tracking-[-0.04em] ${dark ? "text-paper" : "text-ink"}`}>
              {name}
              <span className={dark ? "text-lime" : ""}>.</span>
            </p>
          </div>
          <div className="flex gap-2">
            <span className={`h-6 w-20 md:h-8 md:w-28 ${dark ? "bg-lime" : "bg-ink"}`} />
            <span className={`h-6 w-14 border md:h-8 md:w-20 ${dark ? "border-paper/60" : "border-ink"}`} />
          </div>
        </div>
        <div className="col-span-5 grid grid-rows-3 gap-3">
          <div className={`row-span-2 ${dark ? "bg-lime" : tone === "lime" ? "bg-ink" : "bg-lime"}`} />
          <div className={`border ${dark ? "border-paper/40" : "border-ink"} grid place-items-center`}>
            <span className={`h-1.5 w-1/2 ${line} opacity-40`} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Project({ p, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.96]);

  return (
    <article ref={ref} className="grid md:grid-cols-12">
      <motion.a
        href="#kontakt"
        aria-label={`Projekt ${p.name}`}
        className={`group relative block overflow-hidden ${p.bg} ${p.align} ${i % 2 ? "md:justify-self-end" : ""}`}
        initial={{ clipPath: "inset(12% 8% 12% 8%)", opacity: 0 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="p-5 md:p-14">
          <motion.div style={{ y, scale }} className="transition-transform duration-700 ease-out-expo group-hover:[transform:translateY(-2%)_scale(1.015)]">
            <MockScreen tone={p.tone} name={p.name} />
          </motion.div>
        </div>
        <div className="flex items-end justify-between gap-6 px-5 pb-6 md:px-14 md:pb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">
              {p.n} / {p.type} / {p.year}
            </p>
            <h3 className="mt-2 text-4xl font-semibold tracking-[-0.035em] md:text-7xl">{p.name}</h3>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-3 text-right">
            <span className="hidden max-w-[16ch] text-sm leading-tight sm:block">{p.metric}</span>
            <span className="grid size-12 place-items-center rounded-full border border-current transition-all duration-500 group-hover:rotate-45 group-hover:bg-paper group-hover:text-ink md:size-16">
              <ArrowUpRight className="size-5 md:size-6" strokeWidth={1.5} />
            </span>
          </div>
        </div>
      </motion.a>
    </article>
  );
}

export default function Work() {
  return (
    <section id="prace" className="border-t border-ink bg-paper py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid gap-8 md:grid-cols-12">
          <Reveal className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute md:col-span-3">
            (02) Vybrané projekty
          </Reveal>
          <SplitHeading
            lines={["Práce, která mluví", "výsledky."]}
            className="text-4xl font-semibold leading-[0.98] tracking-[-0.035em] md:col-span-9 md:text-7xl"
          />
        </div>

        <div className="mt-16 flex flex-col gap-12 md:mt-24 md:gap-24">
          {projects.map((p, i) => (
            <Project key={p.n} p={p} i={i} />
          ))}
        </div>

        <Reveal className="mt-14 flex items-center justify-between border-t border-ink pt-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
            Ukázkové projekty, reference doplníme
          </span>
          <a href="#kontakt" className="group inline-flex items-center gap-2 underline underline-offset-8">
            Chci podobný výsledek
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
