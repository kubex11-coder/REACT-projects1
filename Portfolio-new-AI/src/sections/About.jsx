import { Counter, Magnetic, Reveal } from "@/components/fx";

const UP = "https://web-designs.cz/wp-content/uploads/2025/02/";

const STATS = [
  { to: 10, label: "Let zkušeností v IT a Web vývoji" },
  { to: 50, label: "Úspěšně dokončených projektů" },
  { to: 30, label: "Spokojených zákazníků z celého světa" },
];

const ICON = "size-5";
const SOCIAL = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/Webtvorba11",
    icon: <svg viewBox="0 0 24 24" className={ICON} fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.9S15.600 3.600 14.200 3.600c-2.900 0-4.700 1.700-4.700 4.800v2.100H6.700v3.300h2.800V22h4z" /></svg>,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@WebDesign-k3s",
    icon: <svg viewBox="0 0 24 24" className={ICON} fill="currentColor" aria-hidden="true"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3L10 15z" /></svg>,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/webdesigns3/",
    icon: <svg viewBox="0 0 24 24" className={ICON} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.500" cy="6.500" r="1" fill="currentColor" stroke="none" /></svg>,
  },
];

export function SocialLinks() {
  return (
    <ul className="flex gap-4">
      {SOCIAL.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.name}
            className="flex size-12 items-center justify-center rounded-full border border-violet/40 bg-black text-white transition-all duration-300 hover:-translate-y-1 hover:border-pink hover:text-pink"
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <Reveal className="relative mx-auto w-full max-w-[460px]">
          <img src={`${UP}hd-purple-and-bleu-paint-splash-drop-transparent-png-701751710946070u4inkm4eoo-1.png`} alt="" aria-hidden="true" loading="lazy" className="absolute -left-[10%] top-[8%] w-[80%] opacity-90" />
          <img src={`${UP}Navrh-bez-nazvu-4-1.png`} alt="Tým Web-Designs" loading="lazy" className="relative w-full" />
        </Reveal>

        <div>
          <Reveal><h2 className="title text-gradient">O Nás</h2></Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-7 text-ink/75">
              Skupina nadšenců do webdesignu a grafiky, kteří v roce 2018 spojili své síly a začali poskytovat designová a webová řešení pro menší firmy. Od té doby naše portfolio spokojených klientů exponenciálně roste. Našli jsme vášeň v tom, co děláme.
            </p>
          </Reveal>

          <dl className="mt-10 grid grid-cols-3 gap-6">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={0.15 + i * 0.08} y={20} className={`flex flex-col-reverse justify-end gap-2 ${i ? "border-l border-violet/30 pl-5" : ""}`}>
                <dt className="text-sm leading-6 md:text-base">{s.label}</dt>
                <dd className="text-[1.7rem] font-semibold leading-none text-price md:text-[2.05rem]"><Counter to={s.to} /></dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a href="#contact" className="inline-flex h-14 items-center rounded-full bg-gradient-brand px-8 text-base font-semibold text-white transition-[filter] hover:brightness-125">
                Kontaktujte nás
              </a>
            </Magnetic>
            <SocialLinks />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
