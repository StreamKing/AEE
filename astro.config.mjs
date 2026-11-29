// @ts-check
import { defineConfig } from "astro/config";
import { BASE_URL } from "./config.js";

// https://astro.build/config
export default defineConfig({
  site: "https://StreamKing.github.io",
  base: BASE_URL,
  devToolbar: {
    enabled: false,
  },
  vite: {
    // Keep virtual modules out of NTFS alternate data stream resolution.
    resolve: {
      alias: [
        {
          find: /^astro:(assets|ssr-manifest)$/,
          replacement: "\0astro:$1",
          customResolver: (id) => id,
        },
      ],
    },
    ssr: {
      noExternal: [/^astro:/],
    },
    optimizeDeps: {
      exclude: ['astro:toolbar:internal'],
    },
  },
});
