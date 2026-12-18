import { Magnetic, Reveal } from "@/components/fx";

const UP = "https://web-designs.cz/wp-content/uploads/";
const POSTS = [
  { title: "Na co se používá React v roce 2025", href: "https://web-designs.cz/cs/na-co-se-pouziva-react-v-roce-2025/", img: `${UP}2025/03/3-1-768x256.png` },
  { title: "Je stále nutné učit se HTML a CSS v roce 2025 jako web developer?", href: "https://web-designs.cz/cs/je-stale-nutne-ucit-se-html-a-css-v-roce-2025-jako-web-developer/", img: `${UP}2025/02/kosile-noBackground-768x768.png` },
  { title: "7 Důvodů pro používání WordPressu v 2025 jako web vývojář", href: "https://web-designs.cz/cs/7-duvodu-pro-pouzivani-wordpressu-v-2025-jako-web-vyvojar/", img: `${UP}2025/02/laptop-593673_1280-768x496.png` },
];

export default function Blog() {
  return (
    <section id="blog" className="section">
      <div className="wrap">
        <div className="mx-auto max-w-xl text-center">
          <Reveal><h2 className="title text-gradient">Postřehy a novinky</h2></Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 leading-7 text-ink/75">
              Držte krok s designovými trendy. Náš blog je plný cenných postřehů a novinek, které vám pomohou orientovat se v digitálním světě.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <Magnetic>
              <a href="https://web-designs.cz/cs/blog-2/" className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-brand px-7 text-[15px] font-semibold text-white transition-[filter] hover:brightness-125">
                Všechny blog příspěvky <span aria-hidden="true" className="text-xs">↗</span>
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {POSTS.map((p, i) => (
            <li key={p.href}>
              <Reveal delay={i * 0.1} y={40}>
                <a href={p.href} className="group block">
                  <div className="flex aspect-[360/203] items-center justify-center overflow-hidden bg-surface">
                    <img src={p.img} alt="" loading="lazy" className="size-full object-contain transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                  </div>
                  <h3 className="mt-5 text-xl font-medium leading-snug transition-colors group-hover:text-violet">{p.title}</h3>
                  <p className="mt-3 text-sm font-semibold text-pink">Číst více <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span></p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
