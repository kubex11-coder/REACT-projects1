import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#sluzby", label: "Služby" },
  { href: "#prace", label: "Práce" },
  { href: "#automatizace", label: "Automatizace" },
  { href: "#postup", label: "Postup" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || open ? "bg-paper/95 backdrop-blur-sm border-b border-line" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:px-10">
          <a href="#top" className="text-xl font-semibold tracking-tight" aria-label="Kubex, domů">
            kubex<span className="inline-block size-2 translate-y-[-2px] bg-lime ml-0.5 border border-ink" />
          </a>

          <nav aria-label="Hlavní navigace" className="hidden md:flex items-center gap-9">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="group relative text-sm">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#kontakt"
              className="group hidden sm:inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-sm text-paper transition-colors hover:bg-lime hover:text-ink"
            >
              Napište nám
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              className="md:hidden p-2 -mr-2"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Zavřít menu" : "Otevřít menu"}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <motion.div style={{ scaleX: progress }} className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-ink" />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-lime pt-24 px-5 md:hidden"
          >
            <nav aria-label="Mobilní navigace" className="flex flex-col">
              {[...links, { href: "#kontakt", label: "Kontakt" }].map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, transition: { delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
                  className="border-b border-ink/20 py-4 text-5xl font-semibold tracking-tight"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
