import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, Reveal, Sparkle } from "@/components/fx";

const UP = "https://web-designs.cz/wp-content/uploads/2025/02/";
const SERVICES = [
  { title: "WEB Vývoj / Grafika", img: `${UP}codeing-1-1024x768.jpg`, text: "Responzivní weby na míru ve WordPressu i Reactu. Rychlé, přehledné a připravené na SEO.", tags: ["WordPress", "React", "SEO"] },
  { title: "UI/UX Design", img: `${UP}app-1-1-683x1024.jpg`, text: "Návrh rozhraní, které návštěvníka vede k cíli: od wireframů přes prototyp až po finální vizuální styl.", tags: ["Wireframy", "Prototypy", "Design systém"] },
  { title: "Grafika / Branding", img: `${UP}blog-2-1.jpg`, text: "Logo, vizuální identita a webová grafika, díky kterým je vaše značka konzistentní a zapamatovatelná.", tags: ["Logo a CI", "Web grafika", "Branding"] },
  { title: "Video tvorba / střih", img: `${UP}blog-3-1.jpg`, text: "Krátká videa, animace, střih a zvukový design pro web i sociální sítě.", tags: ["Střih", "Animace", "Zvukový design"] },
];

export default function Services() {
  const [open, setOpen] = useState(0);
  const shown = SERVICES[open < 0 ? 0 : open];

  return (
    <section id="services" className="section">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8">
        <div>
          <Reveal><h2 className="title text-gradient max-w-[10ch]">Služby co nabízíme</h2></Reveal>
          <div className="relative mt-10 hidden aspect-[294/353] w-full max-w-[300px] overflow-hidden bg-surface lg:block">
            <AnimatePresence mode="popLayout">
              <motion.img
                key={shown.img}
                src={shown.img}
                alt=""
                aria-hidden="true"
                loading="lazy"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="absolute inset-0 size-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>

        <ul className="border-t border-line lg:mt-16 lg:self-start">
          {SERVICES.map((s, i) => {
            const active = open === i;
            return (
              <li key={s.title} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(active ? -1 : i)}
                    aria-expanded={active}
                    aria-controls={`svc-${i}`}
                    className="group flex w-full items-center justify-between gap-4 py-6 text-left"
                  >
                    <span className={`text-lg font-semibold transition-colors duration-300 md:text-xl ${active ? "text-gradient" : "group-hover:text-violet"}`}>
                      {s.title}
                    </span>
                    <motion.span animate={{ rotate: active ? 45 : 0 }} transition={{ duration: 0.5, ease: EASE }} className="text-pink" aria-hidden="true">
                      <Sparkle className="size-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      id={`svc-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7">
                        <p className="max-w-md leading-7 text-ink/75">{s.text}</p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {s.tags.map((t) => (
                            <li key={t} className="rounded-full border border-line px-3.5 py-1 text-sm">{t}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
