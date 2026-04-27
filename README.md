# Trail Studiio — Digital Atelier

A premium AI-powered fashion design platform built as a **UI prototype** using Next.js, Framer Motion, GSAP, and Tailwind CSS v4. Every interaction, animation, and component is crafted to production quality.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion + GSAP |
| Language | JavaScript (JSX) |
| Fonts | Geist Sans + Geist Mono (next/font) |

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
npm run build   # production build
npm start       # start production server
```

---

## Project Structure

```
trail-studio/
├── app/
│   ├── icon.svg                    # Favicon — auto-detected by Next.js App Router
│   ├── layout.js                   # Root layout with metadata
│   ├── page.js                     # Entry — assembles all sections
│   └── globals.css                 # CSS variables + global styles
│
├── components/
│   ├── Navbar.jsx                  # Fixed navbar, scroll progress, mobile menu
│   ├── Hero.jsx                    # Hero with 4-image collage + GSAP reveal
│   ├── Collections.jsx             # Collection grid with hover cards
│   ├── StudioSection.jsx           # Interactive SVG studio (fully functional)
│   ├── TryOnStudio.jsx             # Try-on feature showcase
│   ├── WhyChooseUs.jsx             # Feature highlights
│   ├── Testimonials.jsx            # Designer testimonials
│   ├── Footer.jsx                  # Footer with nav, subscribe, developer credit
│   ├── SectionReveal.jsx           # Scroll-reveal wrapper
│   ├── SmoothScrollProvider.jsx    # Lenis smooth scroll
│   └── UIOnlyModal.jsx             # Demo modal on all non-functional buttons
│
└── public/
    ├── icon.svg                    # T-monogram brand mark
    ├── hero/                       # hero1.png – hero4.png
    └── collections/                # Collection card images
```

---

## Sections

**Navbar** — Fixed, backdrop blur on scroll, gold progress filament, smooth-scroll anchors, mobile overlay menu.

**Hero** — GSAP-animated headline, 4-image collage with precise non-overlapping layout, magnetic CTA buttons.

**Collections** — 3-card hover grid with shimmer, per-card "View Series" + global "Discover All" CTA.

**Studio Preview** — Fully interactive: gender switch, garment selector, fabric swatch picker, SVG avatar, fit score panel, generate animation with scan effect.

**Try-On Studio** — Step-by-step AI try-on feature walkthrough with animated mockup.

**Why Choose Us** — Feature grid with animated highlight cards.

**Testimonials** — Designer testimonials with rating and profile cards.

**Footer** — Platform links, email subscribe, social icons, developer credit (GitHub + LinkedIn).

---

## UI-Only Prototype

This is a **visual prototype**. Non-functional buttons (Book Fitting, Start Creating, View Series, Try Your Look, etc.) open a modal window explaining the demo status and linking to the developer for a full implementation.

The **Studio Preview** section is the only fully interactive component — garment selection, fabric swatches, gender switching, and the generate animation all work end-to-end within the UI.

---

## Design Tokens

```css
--accent:       #C4A35A   /* warm gold */
--background:   #080808   /* near black */
--foreground:   #EDEAE4   /* warm ivory */
--surface-1:    #101012
--surface-2:    #161618
--surface-3:    #1e1e20
```

---

## Developer

**Shubham Panghal** — Full-stack Developer & UI Engineer

- GitHub → [github.com/shubh791](https://github.com/shubh791)
- LinkedIn → [linkedin.com/in/shubham-panghal](https://www.linkedin.com/in/shubham-panghal)

---

*Trail Studiio · Digital Atelier · Est. 2026*
