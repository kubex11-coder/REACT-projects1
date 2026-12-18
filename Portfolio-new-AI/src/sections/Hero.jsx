import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { EASE, Magnetic, Marquee } from "@/components/fx";
import LivingPortrait from "@/components/LivingPortrait";

const IMG = "https://web-designs.cz/wp-content/uploads/2025/02/";
const TICKER = ["Design", "Vývoj", "Grafika", "Web Design", "Logo a CI", "SEO", "Animace", "Web grafika", "Video editing", "Krátká videa", "Video tvorba", "Branding"];

const line = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
});

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  useEffect(() => {
    const move = (e) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  const personX = useTransform(sx, (v) => v * 8);
  const personY = useTransform(sy, (v) => v * 5);

  return (
    <section id="top" className="relative overflow-hidden pt-20">
      <div aria-hidden="true" className="drift pointer-events-none absolute -left-[15%] top-[5%] size-[70vw] max-w-[900px] [background:radial-gradient(closest-side,rgb(140_50_200/0.3),transparent)]" />
      <div aria-hidden="true" className="drift pointer-events-none absolute -right-[10%] top-[10%] size-[50vw] max-w-[700px] [background:radial-gradient(closest-side,rgb(47_70_200/0.22),transparent)]" style={{ animationDelay: "-6s" }} />

      <div className="wrap relative grid grid-cols-1 items-center gap-10 pb-20 pt-12 md:pb-28 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-6">
        <div className="lg:pl-16">
          <h1>
            <motion.span {...line(0.1)} className="block text-[clamp(1.6rem,2.7vw,2.4rem)] font-bold leading-tight">
              Vítejte <span aria-hidden="true">✌</span>
            </motion.span>
            <motion.span {...line(0.2)} className="mt-1 block text-[clamp(2.1rem,3.6vw,3.1rem)] font-bold leading-tight tracking-tight">
              <span className="text-gradient">Web-Designs</span> je
            </motion.span>
            <motion.span {...line(0.3)} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-5">
              <span className="relative shrink-0 pb-1">
                <span className="block pl-14 text-[13px] font-semibold">Profesionální</span>
                <img src={`${IMG}border-star-1.png`} alt="" aria-hidden="true" className="mt-1 h-auto w-[160px] md:w-[186px]" />
              </span>
              <span className="text-[clamp(1.4rem,2.3vw,2rem)] font-semibold leading-[1.15] text-gradient">
                web vývojová<br />společnost
              </span>
            </motion.span>
          </h1>

          <motion.p {...line(0.45)} className="mt-8 max-w-[30rem] text-[15px] leading-8 text-ink/85">
            Vytváříme individuální, responzivní a srozumitelné webové stránky pro pomoc s&nbsp;Vaším podnikáním.
          </motion.p>

          <motion.div {...line(0.55)} className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a href="#contact" className="inline-flex h-11 items-center gap-3 rounded-full bg-gradient-brand px-7 text-[15px] font-semibold text-white transition-[filter] hover:brightness-125">
                Najmi nás <span aria-hidden="true" className="text-xs">↗</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#portfolio" className="btn-ring inline-flex h-11 items-center rounded-full px-7 text-[15px] font-semibold transition-[filter] hover:brightness-125">
                Objev naši práci
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Animovaný portrét (LivingPortrait z Portfolio-JD) */}
        <div className="relative mx-auto w-full max-w-[580px] [container-type:inline-size]">
          <div className="relative aspect-square">
            {/* kruh (scéna), ze kterého postava vystupuje */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
              className="absolute left-[14%] top-[26%] aspect-square w-[72%] rounded-full bg-[radial-gradient(circle_at_50%_25%,#4a6bff_0%,#7a3fe0_55%,#2a1458_100%)] shadow-[0_0_120px_rgb(110_80_255/0.35),inset_0_0_0_2px_rgb(255_255_255/0.12)]"
            />
            {/* orbit kolem kruhu */}
            <div aria-hidden="true" className="spin-slow absolute left-[8%] top-[20%] aspect-square w-[84%] rounded-full border border-dashed border-white/25">
              <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-pink shadow-[0_0_14px_var(--color-pink)]" />
            </div>
            {/* postava: nad středem kruhu volná, pod ním zapuštěná do kruhu (maska .portrait-pop) */}
            <motion.div
              style={{ x: personX, y: personY }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, ease: EASE, delay: 0.45 }}
              className="absolute left-0 top-[17%] w-full"
            >
              <LivingPortrait className="portrait-pop" alt="Člen týmu Web-Designs u pracovního stolu s monitory, klávesnicí, kamerou a dronem" />
            </motion.div>
          </div>
        </div>

        <img src={`${IMG}carton-1-1.png`} alt="" aria-hidden="true" className="absolute bottom-6 left-[calc(50%-31rem)] hidden w-24 opacity-30 xl:block" />
      </div>

      <div className="bg-[linear-gradient(90deg,#4f4a78,#7e6a9c_50%,#4f4a78)] py-3 text-[15px] font-bold text-bg">
        <Marquee items={TICKER} speed={50} />
      </div>
    </section>
  );
}
