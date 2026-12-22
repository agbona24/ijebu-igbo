/// <reference lib="webworker" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    VitePWA({
      // A new version waits until every tab is closed, so nobody loses a half-written form.
      // Visitors still get new pages straight away: page requests go to the network first.
      registerType: "prompt",
      injectRegister: "script-defer",
      manifestFilename: "manifest.json",
      includeAssets: [],
      manifest: {
        id: "/",
        name: "Ijebu-Igbo Heritage",
        short_name: "Ijebu-Igbo",
        description:
          "The Orimolusi and seven Town Obas, the seven towns, people, festivals, food, culture and places of Ijebu-Igbo.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#171513",
        theme_color: "#171513",
        lang: "en",
        categories: ["education", "books", "travel"],
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
        shortcuts: [
          { name: "Seven Towns", url: "/explore/towns" },
          { name: "The Obas", url: "/royal/obas" },
          { name: "People", url: "/people" },
          { name: "Gallery", url: "/gallery" },
        ].map((s) => ({ ...s, icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }] })),
      },
      workbox: {
        globPatterns: ["index.html", "assets/*.{js,css}", "logo-tp.webp"],
        // Never answer "/" from the saved copy while the network works.
        directoryIndex: null,
        navigateFallback: null,
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            // Pages: live version first. Offline, or after 6s on a weak signal, the saved app opens the same address.
            urlPattern: ({ request, sameOrigin }) => sameOrigin && request.mode === "navigate",
            // Copied into the service worker as text, so it can only use what is inside it.
            handler: async ({ request }) => {
              const saved = () => caches.match("/index.html", { ignoreSearch: true });
              const live = fetch(request);
              const slow = new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), 6000));
              try {
                return (await Promise.race([live, slow])) ?? (await saved()) ?? (await live);
              } catch {
                return (await saved()) ?? Response.error();
              }
            },
          },
          {
            // Photos already seen stay available offline and refresh in the background. Films are never stored.
            urlPattern: ({ request, sameOrigin }) => sameOrigin && request.destination === "image",
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "photos",
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 24 * 60 * 60, purgeOnQuotaError: true },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\//,
            handler: "StaleWhileRevalidate",
            options: { cacheName: "font-styles" },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\//,
            handler: "CacheFirst",
            options: {
              cacheName: "font-files",
              cacheableResponse: { statuses: [0, 200] },
              expiration: { maxEntries: 20, maxAgeSeconds: 365 * 24 * 60 * 60 },
            },
          },
        ],
      },
    }),
  ].filter(Boolean),
  build: {
    rollupOptions: {
      output: {
        // Long-lived vendor chunks: app updates don't invalidate the framework cache.
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          motion: ["framer-motion"],
          query: ["@tanstack/react-query"],
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
