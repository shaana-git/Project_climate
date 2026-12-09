# CliDemy — Kid-Friendly Homepage Redesign

A playful, single-page homepage for **CliDemy** (Climate Education for Children), built with React + Vite. Bright colours, floating animal mascots, auto-moving realm panels, flip cards, clickable video shorts, and a confetti-filled CTA.

## Tech

- React 18 + Vite (JavaScript, no TypeScript)
- Plain CSS — one file per component, plus `src/styles/global.css` with all design tokens
- No UI or animation libraries; mascots are hand-built inline SVGs
- Fonts: Fredoka (headings) and Nunito (body) via Google Fonts

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

## Project structure

```
src/
  components/
    Navbar/            sticky nav + mobile hamburger
    Hero/              headline, Riya mascot, floating shapes
    SubjectsCarousel/  auto-moving realm panels (useCarousel)
    AgeCards/          flip cards (click/tap/Enter/Space)
    Features/          "Why Kids Love CliDemy" grid
    VideoSection/      TV-frame featured video + clickable shorts
    HowItWorks/        3 numbered steps
    ParentsCorner/     trust points for parents & teachers
    Testimonials/      quote slider with dots + arrows
    FinalCTA/          confetti banner
    Footer/            links, socials, contact
    common/            Button, SectionWrapper, Mascots, Confetti, BackToTop
  hooks/
    useScrollReveal.js IntersectionObserver fade/slide-up
    useCarousel.js     autoplay, pause, swipe, arrows
  data/
    content.js         ALL text + video IDs (search "REPLACE:")
  styles/
    global.css         colours, spacing, typography, shared animations
```

## Customising content

Every headline, blurb, video ID, and link lives in `src/data/content.js`. Search for `REPLACE:` to find placeholders (video IDs, social URLs, contact email, testimonials) and swap in the real values.

## Deploying free

**Netlify:** run `npm run build`, then drag the `dist/` folder into app.netlify.com — or connect the repo and use build command `npm run build` with publish directory `dist`.

**Vercel:** import the repo at vercel.com; Vite is auto-detected, no settings needed.

Both give you a free HTTPS URL and redeploy on every push.
