/**
 * Everything on the page that's specific to you lives here.
 * Replace the placeholders below — nothing else in the codebase
 * needs to change.
 */
export const siteConfig = {
  // Shown in the header logo and the footer marquee.
  name: "YOUR NAME",

  // Rotates every 4s under "DESIGN WITH" in the hero.
  rotatingWords: ["PURPOSE", "IMPACT", "INTENT"],

  // Typewriter bio under the headline. Write this in your own words —
  // it's the first thing a visitor reads about you.
  bio: "I'm [Your Name] — a freelance designer crafting bold, high-contrast digital experiences that are intuitive, impactful, and built to stand out.",

  // Role shown in the footer marquee, e.g. "CREATIVE DIRECTOR".
  role: "CREATIVE DIRECTOR",

  // Drop your own cut-out portrait/photo (PNG with transparent
  // background works best) into /public and point this at it.
  heroImagePath: "/hero-placeholder.svg",
  heroImageAlt: "Portrait of YOUR NAME",

  nav: ["ARCHIVE", "PROCESS", "LABS"],

  drawerSections: ["PROJECTS", "BLOG", "ABOUT", "RESUME", "LET'S WORK"],
};

export type SiteConfig = typeof siteConfig;
