import { Magnetic, Marquee, Reveal } from "@/components/fx";

const UP = "https://web-designs.cz/wp-content/uploads/";
const PROJECTS = [
  { name: "Carleon", tag: "Website design", url: "https://carleon.cz", img: `${UP}2025/03/Carleon-portfolio-1024x576.png` },
  { name: "OK Recruitment", tag: "Website design", url: "https://okrecruitment.cz/", img: `${UP}2025/03/Portfolio-web-designs-1024x576.png` },
  { name: "Goodflotila", tag: "Website design", url: "https://goodflotila.cz/", img: `${UP}2025/07/Portfolio-web-designs-1024x576.png` },
  { name: "Robodrone", tag: "Website design", url: "https://robodrone.ai/", img: `${UP}2025/07/Portfolio-web-designs1-1024x576.png` },
  { name: "Ukázky designu", tag: "Website design", url: "https://ukazka-designu.cz/", img: `${UP}2025/02/3-1024x576.png` },
  { name: "Překlady", tag: "Vícejazyčný web", url: "https://stepannekut.eu/", img: `${UP}2025/02/5-1024x576.png` },
];
const TECH = ["WordPress", "HTML", "CSS", "JavaScript", "React", "SASS", "Bootstrap", "Git", "TypeScript", "Umělá inteligence"];

export default function Work() {
  return (
    <section id="portfolio" className="bg-surface pt-20 md:pt-28">
      <div className="wrap">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Reveal><h2 className="title text-gradient">Objevte naši práci</h2></Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md text-[17px] leading-7 text-ink/75">
                Některé z našich nedávných projektů. Každý projekt je jedinečný s individuálním designem, který splňuje potřeby zákazníka.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Magnetic strength={0.2}>
              <a
                href="#contact"
                data-cursor=""
                className="btn-ring flex size-36 flex-col items-center justify-center rounded-full text-center text-sm font-bold uppercase leading-tight transition-[filter] hover:brightness-125"
              >
                Dej nám
                <br />
                vědět
                <span aria-hidden="true" className="mt-1 text-pink">↗</span>
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={(i % 3) * 0.08} y={40}>
                <a href={p.url} target="_blank" rel="noreferrer" className="group block" aria-label={`${p.name} – otevřít web`}>
                  <div className="relative aspect-[357/220] overflow-hidden bg-bg">
                    <img
                      src={p.img}
                      alt={`Náhled webu ${p.name}`}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.06]"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-violet/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold leading-tight">{p.name}</h3>
                      <p className="mt-1 text-base text-ink/70">{p.tag}</p>
                    </div>
                    <span aria-hidden="true" className="mt-1 text-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-pink">↗</span>
                  </div>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20 border-t border-line py-6 text-sm font-semibold uppercase tracking-widest text-ink/40 md:mt-28">
        <Marquee items={TECH} reverse speed={60} />
      </div>
    </section>
  );
}
