import { Check } from "lucide-react";
import { Reveal, trackSpot } from "@/components/fx";

const PLANS = [
  { price: "5000", unit: "jednostránkový web", items: ["Jednostránkový web", "Plně responzivní", "UI & UX", "SEO Optimalizace", "Další služby"] },
  { price: "7500", unit: "vícestránkový web", items: ["Vícestránkový web", "Plně responzivní", "UI & UX", "SEO Optimalizace", "Další služby"] },
  { price: "5000", unit: "video edit", items: ["Video editing", "Video tvorba", "Animace", "Zvukový design", "Grafika"] },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section bg-surface">
      <div className="wrap">
        <Reveal><h2 className="title text-gradient mb-14 text-center">Ceník</h2></Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.unit} delay={i * 0.1} y={40} className="h-full">
              <article onMouseMove={trackSpot} className="spot flex h-full flex-col rounded border border-line bg-bg/40 p-8 transition-colors duration-500 hover:border-violet/50">
                <h3 className="text-center text-xl font-bold">Cena za službu</h3>
                <p className="mt-4 text-center text-[1.75rem] font-extrabold leading-none text-price">od {p.price},- CZK</p>
                <p className="mt-2 text-center text-base text-ink/80">/ {p.unit}</p>

                <ul className="my-8 flex-1 space-y-3.5">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-[15px]">
                      <Check className="size-4 shrink-0 text-pink" aria-hidden="true" /> {it}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="btn-ring flex h-12 items-center justify-center rounded-full text-[15px] font-semibold transition-[filter] hover:brightness-125">
                  Dej nám vědět
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
