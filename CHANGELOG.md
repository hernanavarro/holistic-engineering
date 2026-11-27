# Changelog

All notable changes to this project are documented here. Format: version + date, most recent first.

## [Unreleased]

## [1.0.2] - 2026-11-27

### Security
- Next.js updated from 15.5.22 to 15.5.29, fixing several advisories: remote code execution in the Image Optimization API (SVG/AVIF), cache poisoning in SSG/ISR, denial of service with Server Actions, HttpOnly cookie exposure on Edge routes and the SVG rejection bypass in image optimization. `eslint-config-next` follows to 15.5.29.
- `sharp` override raised from `^0.35.3` to `^0.35.5` (fixes the libheif and librsvg vulnerabilities).
- New `postcss` override (`"$postcss"`) so the copy bundled inside Next.js also uses the patched postcss 8.5.34 (fixes XSS in stringify output and arbitrary `.map` file reads via `sourceMappingURL`) without moving to Next 16.
- Patched transitive build/dev dependencies via `npm audit fix`: brace-expansion, browserslist, js-yaml, minimatch, nanoid, source-map-js, postcss-selector-parser, baseline-browser-mapping and `@typescript-eslint/*`. `npm audit` now reports 0 vulnerabilities.

### Changed
- Dependencies updated within their current ranges: react and react-dom 19.3.1, postcss 8.5.34, autoprefixer 10.7.0, eslint 9.39.5, `@types/react` 19.3.3, `@types/react-dom` 19.3.0, `@types/node` 20.19.43.

## [1.0.1] - 2026-11-18

### Added
- Vercel Web Analytics: added the `@vercel/analytics` package and the `<Analytics />` component in the root layout (`src/app/layout.tsx`), so visits, top pages, referrers, countries and devices show up in the project's Analytics tab on Vercel. Web Analytics must also be enabled for the project in the Vercel dashboard.

## [1.0.0] - 2026-11-15

### Added
- A page for each training level at `/formaciones/<slug>` (Tarot Evolutivo, Registros Akáshicos Nivel I and Nivel II y III, Reiki Usui Nivel I, II and III, Reiki Kundalini), following the order of Jimena's Canva pages: hero with "Reservar mi lugar", what it is and who it's for, "¿Para qué te puede servir?", "¿Qué vamos a ver?", cursada / incluye / valor ("Valor: próximamente 2027") and a link to the next level. Content lives in `programa` on each level in `formaciones` (`src/data/content.ts`).

### Changed
- Formaciones: "Programa completo" now opens the level's own page on the site instead of its Canva page.
- Formaciones: rebuilt around four trainings — Tarot Evolutivo, Registros Akáshicos (Nivel I; Nivel II y III), Reiki Usui (Nivel I, II, III and Maestría, "Próximamente") and Reiki Kundalini (one training covering Nivel 1, 2, 3 and Maestría). The header gets buttons that jump to each one; each training is a band with its general info (modalidad, incluye) on the left and its levels as a numbered path on the right. Each level shows what you learn, cursada (number of encounters only), requisito and valor (all "Valor: próximamente 2027" for now, with a "Consultar valor" button, until the 2027 prices are set), a "Programa completo" link to its Canva page and a "Consultar" button that opens WhatsApp naming that level. Content from Jimena's Canva pages, in `formaciones` in `src/data/content.ts`.
- Home, La propuesta: Sesiones card now also lists Limpiezas Energéticas and Coaching Holístico; Formaciones eyebrow adds Tarot Evolutivo; the Membresías card is now "Membresía" with the eyebrow "Metanoia" (the navbar label follows).
- Sesiones: Tarot Evolutivo and Limpiezas Energéticas show a "Consultar valor" button instead of a price; it opens WhatsApp asking for that session's price (`precio: null` in `sesiones`).
- Sesiones: real prices — Reiki, Registros Akáshicos, Constelaciones and Biodescodificación $80.000, Coaching Holístico $55.000 — each shown with "· 1 hora" next to the price (`duracion` in `sesiones`).
- Alquimia: new price — $550.000 ARS / 500 USD, or two payments of 275 USD (the two-payment option in pesos was removed).
- Yoga: new "Pack mensual" block under Horarios — Pack x 4 clases $52.000, Pack x 8 clases $62.000 (`packs` in `yoga`).
- Membresía: the three plans (Semilla, Raíz, Floración) are replaced by a single full-width Metanoia card (info on the left, price and subscribe button on the right; stacked on mobile) — summary of the Klouser page, $40.000 ARS / mes, and a "Suscribirme" button to https://klouser.app/group/metanoia-2 (`metanoia` in `src/data/content.ts`). The FAQ answer, page metadata and WhatsApp message now talk about Metanoia.
- Testimonios: the testimonial labeled "Membresía Raíz · 6 meses" now reads "Membresía · 6 meses", since the Raíz plan no longer exists.
- Membresías: the "Consultar" button on each plan (it pointed to `#`) now opens WhatsApp with a message naming that plan (Semilla, Raíz or Floración).
- The navbar "Contacto" and the closing "Contactame" now open WhatsApp with a message about the page the visitor is on (Sesiones, Yoga, Formaciones, Membresías, Alquimia); the home keeps the general message. Messages live in `whatsappMensajesPorSeccion` in `src/data/content.ts`.

## [0.1.1] - 2026-11-09

### Added
- Alquimia page (`/alquimia`) with the program's content from Jimena's Canva: hero over the Canva cover photo (`fondo` in `alquimiaPagina.hero`, darkened so the white text reads), who it's for, what the mentoring is about (6 encounters · 90 minutes · 3 months), how we work (3 steps), what's included, who accompanies you (links to Quién soy) and the price block ($450.000 ARS / 450 USD, or two payments of $250.000 / 250 USD; bank transfer, Mercado Pago, Wise or PayPal; notes on the deposit and Mercado Pago installments). Its buttons open WhatsApp with an Alquimia-specific message. Content lives in `alquimiaPagina` in `src/data/content.ts`.

### Changed
- Yoga: real class schedule — Monday and Wednesday at 18:30 and 20 hs, Tuesday and Thursday at 17 hs.
- Yoga: the class is now called "Yoga Dinámico" (was "Clases semanales"), matching Jimena's own material; the home card's label reads "Yoga Dinámico · Presencial".
- The "Quiero saber más" button on the Alquimia banner (Sesiones page) now goes to `/alquimia`.

## [0.1.0] - 2026-11-04

### Changed
- "Quién soy" text updated with Jimena's wording.
- Sesiones: each card now uses Jimena's description of the therapy and shows a price at the bottom (`precio` in `sesiones`, `src/data/content.ts`; "$ —" until real prices are set). Added Limpiezas Energéticas and Coaching Holístico (replaces Sesión Integradora); Constelaciones renamed Constelaciones Familiares.
- "Biodescodificación" spelling used across the site.
- Yoga: only weekly in-person classes (recorded classes and workshops/retreats removed), with a "Horarios" block (`horarios` in `yoga`, `src/data/content.ts`; placeholders until the real schedule is set). Home card and page description updated to match.
- Gender-neutral wording across the site ("personas"/"quienes" instead of "mujeres"/"las que"), including the site description.
- Footer simplified to a single row: logo + name (links to the home) on the left, copyright in the middle, social icons on the right; stacked and centered on mobile. The section menu was removed from the footer (the sticky navbar already covers it).
- Footer icons no longer sit inside circles and are larger (32px), arena turning white on hover.
- Real social links set: Instagram, Facebook, YouTube and TikTok (@ingenieria.holistica).
- Testimonios: the grid is now a single-row carousel (3 cards on desktop, 2 on tablet, 1 on mobile). It advances every 6 seconds and loops, pauses on hover/touch/focus, and doesn't autoplay with reduced motion. It can be swiped, with ← → arrows next to the title (hidden on mobile) and dots below. Interval set by `INTERVALO_MS` in `src/components/Testimonios.tsx`.
- Rounded corners on every card across the site (8px): La propuesta, Testimonios, Sesiones, Membresías and Formaciones; the Alquimia banner gets 12px.

### Added
- Contact and social icons in the footer, bottom right (copyright moves to the bottom left, above it a thin divider; centered and stacked on mobile). Brand colors: arena outline icons on black, violeta on hover. Instagram, Facebook, YouTube and TikTok show only when their link is set in the `redes` list in `src/data/content.ts`; WhatsApp always shows and opens the chat with the default message.

### Removed
- "Ver clases disponibles" button on the Yoga page (it had no destination).
- Floating green WhatsApp button (its role moves to the WhatsApp icon in the footer; the navbar "Contacto" and the closing "Contactame" still open WhatsApp).

## [0.0.4] - 2026-10-26

### Added
- Site restructured from a single page into a home + one page per section: `/sesiones`, `/yoga`, `/formaciones`, `/membresias` (route group `src/app/(secciones)`, with per-page titles and descriptions).
- "La propuesta" block on the home with one card per section linking to its page.
- Closing call-to-action ("¿Sentís que es tu momento?", light weight, compact) with a "Contactame" WhatsApp button at the end of every section page (not on the home).

### Changed
- Navbar, footer and WhatsApp button moved to the root layout so they appear on every page.
- Menu order is now Sesiones · Yoga · Formaciones · Membresías · Quién soy; "Quién soy" goes to `/#quien-soy` from any page. The current section is highlighted, the logo links to the home and the mobile menu closes on navigation.
- Real WhatsApp number (+54 9 351 517-1023) for the floating button, navbar and closing CTA.
- Hero button "Conocer el proceso" now scrolls to "La propuesta".
- Navbar button "Comenzar" replaced by "Contacto" (opens WhatsApp).
- Menu, footer and home cards are driven by a single `secciones` list in `src/data/content.ts`; adding a section means creating its page and adding it there.
- Home now shows Hero, Quién soy, La propuesta, Testimonios and FAQ; Sesiones, Yoga, Formaciones and Membresías moved to their own pages.

## [0.0.3] - 2026-10-18

### Changed
- Brand palette aligned to the identity manual: violeta `#80688B`, lavanda `#E6DFEC`, crema `#F7F6F4`, arena `#D4C29E`, negro `#161616` (light/mid variants re-derived; hard-coded rgba values updated).
- Hero, section and card titles now use the sans title font (stand-in for Neue Haas Grotesk Display Pro, per the manual); the emphasized word keeps Cormorant Garamond italic as an accent. Body copy stays in Cormorant Garamond.
- Hero accent phrase ("hacerte responsable") uses a new, more saturated `lavanda-viva` (`#C7AEDB`) at medium weight so it stands out on the dark photo (Cormorant 500 now loaded). Title lines are balanced and "de ella" no longer breaks onto its own line.
- "Formaciones" section background switched from black to the brand violeta; eyebrow, accent and labels use arena-light and body copy is brighter for contrast on the new background.

## [0.0.2] - 2026-10-12

### Changed
- Hero headline and subtitle rewritten ("Tu vida puede cambiar cuando decidís hacerte responsable de ella").
- New profile photo in the "Quién soy" section (`quiensoy-foto-2.jpg` on Vercel Blob).
- "Quién soy" photo now framed as an arch with offset outline, lavender halo and soft violet shadow.

### Added
- Studio photo in the "Yoga que trabaja desde adentro" section (`yoga-sala.jpg` on Vercel Blob), leaf-shaped frame, now also visible on mobile.
- Hero background photo (`hero-fondo.jpg` on Vercel Blob) with a dark veil matching the current live page; hero text, logo and secondary button switched to light colors.

## [0.0.1] - 2026-08-02

### Added
- Real logo (leaf + spark, transparent background) in navbar, footer, and hero, replacing the hand-drawn SVG.
- Favicon and apple-touch-icon generated from the logo.
- Images (logo, favicon, apple-icon) served from Vercel Blob instead of being versioned in the repo.
- Profile photo in the "Quién soy" section, served from Vercel Blob.

### Changed
- Footer copyright switched to English (`© {year} · All rights reserved`).
- Primary typeface switched from Jost to Inter, the closest free match to the brand's Neue Haas Grotesk Display Pro (a paid font).
