// Tailwind 3 runs through PostCSS. Astro picks this file up on its own, which
// replaces the old @astrojs/tailwind integration (it supports Astro 5 at most).
// src/styles/global.css still carries the @tailwind directives.
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
