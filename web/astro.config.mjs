import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";

// GitHub Pages serves project sites under a subpath like `https://igorcsis.github.io/nifty-vid/`.
// Astro needs to know that subpath so it can prepend it to every internal link and asset URL.
// In local dev we want the root path so things work at `http://localhost:4321/`.
const isProd = process.env.NODE_ENV === "production";

export default defineConfig({
  site: "https://igorcsis.github.io",
  base: isProd ? "/nifty-vid" : "/",
  vite: {
    build: {
      // Keep min-width media queries. Without this, the CSS minifier in Astro 7
      // rewrites them as (width>=...) range syntax, which Safari before 16.4
      // ignores, so older iPhones would get the mobile layout at every width.
      cssTarget: ["chrome87", "edge88", "firefox78", "safari14"],
    },
    // tsconfig's "paths" entry is read by the TypeScript checker but NOT by Vite,
    // which is what actually resolves imports at dev/build time. We have to repeat
    // the alias here so `@/foo` works inside frontmatter, scripts, and component
    // tags alike. Otherwise script blocks fail with cryptic esbuild errors.
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
});
