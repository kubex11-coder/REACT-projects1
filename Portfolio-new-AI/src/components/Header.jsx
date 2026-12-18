import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { EASE } from "./fx";

const UP = "https://web-designs.cz/wp-content/uploads/2025/02/";

export const NAV = [
  { label: "Domů", href: "#top" },
  { label: "O Nás", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Ceník", href: "#pricing" },
  { label: "Blog", href: "https://web-designs.cz/cs/blog-2/" },
  { label: "Kontakt", href: "#contact" },
];

export function Logo({ small = false }) {
  return (
    <a href="#top" aria-label="Web-Designs, domů" className="block shrink-0">
      <img
        src={small ? `${UP}FullLogo_Transparent_NoBuffer111-1024x680.png` : `${UP}FullLogo_Transparent_NoBuffer-1-1024x315.png`}
        alt="Web-Designs"
        className={small ? "h-16 w-auto" : "h-11 w-auto"}
      />
    </a>
  );
}

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200 && !open);
    setSolid(y > 40);
  });

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid || open ? "border-b border-line bg-bg/90 backdrop-blur-md" : ""
        }`}
      >
        <div className="wrap flex h-20 items-center justify-between">
          <div className="relative z-[60]"><Logo /></div>
          <nav aria-label="Hlavní navigace" className="hidden items-center gap-8 lg:flex">
            {NAV.map((n, i) => (
              <a key={n.href} href={n.href} className={`link-u text-[15px] ${i === 0 ? "text-violet" : "text-ink/75 hover:text-ink"}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="relative z-[60] flex items-center gap-4">
            <div className="hidden text-xs font-bold tracking-widest sm:block" aria-label="Jazyk">
              <a href="https://web-designs.cz/" hrefLang="en" className="text-mute hover:text-ink">EN</a>
              <span className="mx-2 text-mute">/</span>
              <span className="text-ink" aria-current="true">CS</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Zavřít menu" : "Otevřít menu"}
              className="flex size-11 flex-col items-center justify-center gap-[6px] rounded-full border border-line lg:hidden"
            >
              <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }} className="block h-px w-5 bg-ink" />
              <motion.span animate={{ opacity: open ? 0 : 1 }} className="block h-px w-5 bg-ink" />
              <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }} className="block h-px w-5 bg-ink" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg px-6 lg:hidden"
          >
            <nav aria-label="Mobilní navigace" className="flex flex-col gap-3">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease: EASE }}
                  className="text-4xl font-bold tracking-tight"
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
