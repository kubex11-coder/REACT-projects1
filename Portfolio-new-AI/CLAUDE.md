# Portfolio digitálního studia

Prémiový portfolio web digitálního studia. Komunikace s uživatelem česky, kód a názvy souborů anglicky.

## Stack
- React 19 + Vite 8, čisté JavaScript (JSX), bez TypeScriptu
- Tailwind CSS v4 (`@tailwindcss/vite`), alias `@` → `src/`
- shadcn/ui (`components.json`, styl base-nova, `tsx: false`)
- Motion (`import { motion } from "motion/react"`), Lucide React
- GSAP a Lenis zatím NEJSOU nainstalované. Přidat až při skutečné potřebě (pinning, složité timeline, smooth scroll).

## Příkazy
- `npm start` / `npm run dev` – dev server
- `npm run build` – produkční build (ověř před dokončením úkolu)

## Registry komponent (instaluj jen konkrétní komponenty, nikdy ne celé knihovny)
- `npx shadcn@latest add button` – shadcn/ui
- `npx shadcn@latest add @magicui/<name>` – Magic UI
- `npx shadcn@latest add @aceternity/<name>` – Aceternity UI
- `npx shadcn@latest add @react-bits/<Name>-JS-CSS` – React Bits (varianty `JS-CSS`, `JS-TW`)
- 21st.dev – přes Magic MCP, nebo `npx shadcn@latest add "https://21st.dev/r/<autor>/<komponenta>"`
- Před použitím API knihovny ověř aktuální dokumentaci přes Context7 MCP.
- Vizuální kontrolu stránky dělej přes Playwright MCP (desktop i mobil).

## Designová pravidla
- Úroveň Awwwards: prémiový, originální, promyšlený do detailu.
- Swiss design + moderní technologický minimalismus: pevná mřížka, hodně prostoru, přísná hierarchie.
- Výrazná typografie a originální kompozice. Typografie je hlavní vizuální prvek, velké nadpisy, kontrast velikostí a řezů.
- Asymetrické, ale vyvážené rozložení.
- Velké prezentace realizovaných projektů (full-bleed, velké obrazové plochy, ne malé karty).
- Profesionální scroll animace a mikrointerakce: účelné, plynulé, nikdy dekorativní kvůli efektu.
- Respektuj `prefers-reduced-motion`. Animuj `transform` a `opacity`, ne layout.

## Čeho se vyvarovat
- Generické AI gradienty (fialovo-modré přechody, mesh blob pozadí).
- Přehnaně zaoblené karty, stíny všude.
- Nadměrný glassmorphismus a blur.
- Opakující se šablonovité sekce (ikona + nadpis + text ve třech sloupcích dokola).
- Neupravené výchozí komponenty z knihoven.

## Jednotná identita
Každou komponentu z registrů (shadcn, Magic UI, Aceternity, React Bits, 21st.dev) po vložení přizpůsob: barvy, typografie, rádiusy, spacing a timing animací vždy přes sdílené design tokeny (CSS proměnné v `src/index.css`). Nic nenech ve výchozím vzhledu knihovny.

## Kvalita
- Responzivita mobile-first, ověř šířky 360, 768, 1280, 1920 px.
- SEO: sémantické HTML, jedno `h1` na stránku, meta tagy, Open Graph, správné `alt`.
- Přístupnost: kontrast WCAG AA, viditelný focus, ovládání klávesnicí, ARIA jen kde je nutná.
- Výkon: lazy loading obrázků a těžkých sekcí, moderní formáty (AVIF/WebP), `font-display: swap`, žádné zbytečné závislosti.
