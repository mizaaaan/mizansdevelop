# Creative Director Portfolio

A dark, high-contrast portfolio: a GPU particle field with mouse-repulsion
and bloom, a scramble-text hero headline, a looping typewriter bio, an
infinite marquee footer, and a spring-animated contact drawer.

## Stack

React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion + Three.js
(with the `EffectComposer` / `UnrealBloomPass` post-processing addons).

## Getting started

```bash
npm install
npm run dev
```

Then open the printed `localhost` URL.

## Make it yours

Everything specific to you — name, bio, rotating words, nav labels, hero
photo — lives in one file: `src/config/content.ts`. Edit that and nothing
else needs to change.

Drop your own cut-out photo (a PNG with a transparent background works
best) into `public/` and point `heroImagePath` in that config file at it.
A placeholder SVG silhouette ships in its place so the app runs as-is.

## Notes on what's genericized vs. the original brief

The spec this was built from named a specific person, bio, and a hosted
image URL. Those are someone else's name/copy/asset, so they're not
reproduced here — the name/bio fields are clearly-labeled placeholders in
`content.ts`, and the hero image is a generic placeholder graphic instead
of the original hotlinked file. Everything else — the design system,
layout, animation choreography, and interactions — is built exactly to
the spec.

## Structure

```
src/
  App.tsx                   # layering + top-level state
  config/content.ts         # your name/bio/photo/nav — edit this
  components/
    ParticleBackground.tsx  # Three.js field + bloom + pointer repulsion
    Header.tsx
    HeroContent.tsx         # headline + scramble word + typewriter bio
    ScrambleText.tsx
    HeroImage.tsx
    FooterMarquee.tsx
    InfoDrawer.tsx          # side panel + commission form
```

## Performance

`ParticleBackground` properly disposes its geometries, materials,
renderer, and composer on unmount, and removes its `window` event
listeners — safe for hot-reload and route changes alike.
