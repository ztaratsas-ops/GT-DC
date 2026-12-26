import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  // Relative base so the same build works at a domain root or under a
  // subpath (GitHub Pages serves from /GT-DC/).
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg"],
      manifest: {
        name: "Fall Line",
        short_name: "Fall Line",
        description:
          "Zoe's DC fall — what to do right now, the bucket list, and the map.",
        theme_color: "#17171A",
        background_color: "#17171A",
        display: "standalone",
        orientation: "portrait",
        start_url: "./",
        scope: "./",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
        // Capitol Girl (public/capitol-girl) and Meal Prep (public/meal-prep)
        // are separate apps with their own service workers; keep Fall Line's
        // worker out of their pages.
        globIgnores: ["capitol-girl/**", "meal-prep/**"],
        navigateFallbackDenylist: [/\/capitol-girl\//, /\/meal-prep\//],
        runtimeCaching: [
          {
            // Dark map tiles — cache so the map survives offline revisits.
            urlPattern: /^https:\/\/[a-d]\.basemaps\.cartocdn\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "map-tiles",
              expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Weather — fresh when online, last-known when not.
            urlPattern: /^https:\/\/api\.open-meteo\.com\/.*/i,
            handler: "NetworkFirst",
            options: {
              cacheName: "weather",
              networkTimeoutSeconds: 4,
              expiration: { maxEntries: 4, maxAgeSeconds: 60 * 60 * 6 },
            },
          },
        ],
      },
    }),
  ],
});
