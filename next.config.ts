import type { NextConfig } from "next";

/**
 * A static site: `next build` writes it to `out/`, to host anywhere. The pricing page reads the
 * packs at build time, and again in the browser for any change since.
 */
const config: NextConfig = {
  output: "export",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default config;
