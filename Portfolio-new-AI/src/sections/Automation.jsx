import { motion } from "motion/react";
import { SplitHeading, Reveal, Counter } from "@/components/motion-kit";

const nodes = [
  { id: "form", label: "Poptávka z webu", sub: "formulář", x: 20, y: 40 },
  { id: "crm", label: "CRM", sub: "zapsáno do 2 s", x: 250, y: 130 },
  { id: "ai", label: "AI třídění", sub: "priorita + odpověď", x: 20, y: 220 },
  { id: "mail", label: "Odpověď klientovi", sub: "e-mail", x: 250, y: 310 },
  { id: "team", label: "Tým", sub: "notifikace", x: 20, y: 400 },
];
const paths = [
  "M 200 70 C 250 70, 200 160, 250 160",
  "M 250 160 C 200 160, 270 250, 200 250",
  "M 200 250 C 250 250, 200 340, 250 340",
  "M 250 340 C 200 340, 270 430, 200 430",
];

function Flow() {
  return (
    <svg viewBox="0 0 440 480" className="w-full" role="img" aria-label="Diagram automatizace: poptávka se automaticky zapíše do CRM, vyhodnotí, odešle se odpověď a upozorní tým.">
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          className="flow-line"
          stroke="#c8f43a"
          strokeWidth="1.5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.35, duration: 0.6 }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.g
          key={n.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <rect x={n.x} y={n.y} width="180" height="60" fill="#0d0d0b" stroke="#f3f2ed" strokeOpacity="0.5" />
          <rect x={n.x} y={n.y} width="6" height="60" fill="#c8f43a" />
          <text x={n.x + 20} y={n.y + 27} fill="#f3f2ed" fontSize="15" fontWeight="600">{n.label}</text>
          <text x={n.x + 20} y={n.y + 46} fill="#f3f2ed" fillOpacity="0.55" fontSize="11" fontFamily="ui-monospace, monospace" letterSpacing="1">
            {n.sub.toUpperCase()}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

const stats = [
  { to: 12, suffix: " h", label: "ušetřeno týdně u průměrného klienta" },
  { to: 94, suffix: " %", label: "méně chyb v opakovaných úkonech" },
  { to: 2, suffix: " s", label: "než poptávka skončí v CRM" },
];

export default function Automation() {
  return (
    <section id="automatizace" className="bg-ink py-28 text-paper md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/60">
              (03) Automatizace
            </Reveal>
            <SplitHeading
              lines={["Nechte stroje", "dělat nudnou práci."]}
              accentWords={["stroje"]}
              className="mt-6 text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-8xl [&_.bg-lime]:text-ink"
            />
            <Reveal delay={0.2} className="mt-8 max-w-md text-lg leading-snug text-paper/75">
              Propojíme váš web, e-mail, fakturaci, CRM i sklad. Poptávky se samy třídí, reporty
              samy odcházejí a váš tým se věnuje práci, která dává smysl.
            </Reveal>

            <dl className="mt-14 divide-y divide-paper/20 border-y border-paper/20">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className="grid grid-cols-[auto_1fr] items-baseline gap-6 py-6">
                  <dt className="min-w-[3.2ch] text-6xl font-semibold tracking-[-0.04em] text-lime md:text-7xl">
                    <Counter to={s.to} suffix={s.suffix} />
                  </dt>
                  <dd className="max-w-[26ch] text-sm leading-tight text-paper/70">{s.label}</dd>
                </Reveal>
              ))}
            </dl>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/40">
              Ilustrační hodnoty, nahradit reálnými daty
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border border-paper/25 p-6 md:p-10">
              <div className="mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-paper/60">
                <span>Workflow / Poptávky</span>
                <span className="flex items-center gap-2">
                  <span className="ping-dot relative inline-block size-2 rounded-full bg-lime" />
                  běží
                </span>
              </div>
              <Flow />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
