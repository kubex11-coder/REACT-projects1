import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, Magnetic, Reveal } from "@/components/fx";
import { Logo, NAV } from "@/components/Header";
import { SocialLinks } from "@/sections/About";

const UP = "https://web-designs.cz/wp-content/uploads/2025/02/";

const FIELDS = [
  { name: "name", label: "Celé jméno", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Předmět zprávy", type: "text" },
];

const inputCls =
  "w-full rounded border border-line bg-surface px-4 text-base text-ink outline-none transition-colors placeholder:text-mute focus:border-violet";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section id="contact" className="section relative overflow-hidden bg-surface">
        <div aria-hidden="true" className="drift pointer-events-none absolute -right-[15%] bottom-0 size-[60vw] max-w-[800px] [background:radial-gradient(closest-side,rgb(140_50_200/0.2),transparent)]" />
        <div className="wrap relative grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal><h2 className="title text-gradient">Přemýšlíte o nějakém projektu?</h2></Reveal>
            <Reveal delay={0.15} className="mt-10 hidden lg:block">
              <img src={`${UP}png-transparent-envelope-no-limit-adventures-paper-adhesive-tape-mail-night-club-miscellaneous-purple-angle-removebg-preview.png`} alt="" aria-hidden="true" loading="lazy" className="w-full max-w-[360px]" />
            </Reveal>
          </div>

          <div>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} role="status" className="rounded border border-line bg-bg p-10">
                  <p className="text-2xl font-bold text-gradient">Děkujeme!</p>
                  <p className="mt-3 text-ink/75">Zpráva je připravená. Ozveme se vám co nejdřív.</p>
                </motion.div>
              ) : (
                <motion.form key="form" exit={{ opacity: 0, y: -16 }} onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                  {FIELDS.map((f) => (
                    <div key={f.name}>
                      <label htmlFor={f.name} className="sr-only">{f.label}</label>
                      <input id={f.name} name={f.name} type={f.type} autoComplete={f.autoComplete} placeholder={f.label} required className={`${inputCls} h-14`} />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="message" className="sr-only">Napište svou zprávu</label>
                    <textarea id="message" name="message" rows={6} placeholder="Napište svou zprávu" required className={`${inputCls} resize-none py-4`} />
                  </div>
                  <Magnetic>
                    <button type="submit" className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-brand px-8 text-[15px] font-semibold text-white transition-[filter] hover:brightness-125">
                      Odeslat zprávu <span aria-hidden="true" className="text-xs">↗</span>
                    </button>
                  </Magnetic>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <footer className="border-t border-violet/30 bg-bg">
        <div className="wrap flex flex-col items-center justify-between gap-8 py-10 md:flex-row">
          <Logo small />
          <nav aria-label="Patička" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {NAV.map((n) => <a key={n.href} href={n.href} className="link-u text-[15px] text-ink/75 hover:text-ink">{n.label}</a>)}
          </nav>
          <SocialLinks />
        </div>
        <div className="wrap flex flex-col items-center justify-between gap-3 pb-8 text-sm text-ink/70 sm:flex-row">
          <span>Web-designs since 2018 © All rights reserved</span>
          <a href="#top" className="link-u hover:text-ink">Nahoru ↑</a>
        </div>
      </footer>
    </>
  );
}
