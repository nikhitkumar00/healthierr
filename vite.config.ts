import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Same env var src/database/db.ts reads, so the service worker and the app
  // can never disagree about the API host.
  const pbHost = loadEnv(mode, process.cwd(), "").VITE_POCKETBASE_URL;
  const apiPattern = pbHost
    ? new RegExp(`^${pbHost.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/.*$`)
    : /^$/;

  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: "autoUpdate",
        devOptions: {
          enabled: true,
        },
        workbox: {
          globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
          runtimeCaching: [
            // Caches GET requests
            {
              urlPattern: apiPattern,
              handler: "NetworkFirst",
              method: "GET",
              options: {
                cacheName: "api-cache",
                expiration: {
                  maxEntries: 50,
                  maxAgeSeconds: 2 * 24 * 60 * 60, // 2 days
                },
              },
            },
            // Caches POST requests with background sync
            {
              urlPattern: apiPattern,
              handler: "NetworkOnly",
              method: "POST",
              options: {
                backgroundSync: {
                  name: "api-cache",
                  options: {
                    maxRetentionTime: 24 * 60, // Retry for max of 24 Hours
                  },
                },
              },
            },
          ],
        },
        manifest: {
          name: "Healthierr",
          short_name: "Healthierr",
          icons: [
            {
              src: "/pwa-192x192.png",
              sizes: "192x192",
              type: "image/png",
              purpose: "any",
            },
            {
              src: "/pwa-512x512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "any",
            },
            {
              src: "/pwa-maskable-192x192.png",
              sizes: "192x192",
              type: "image/png",
              purpose: "maskable",
            },
            {
              src: "/pwa-maskable-512x512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "maskable",
            },
          ],
          start_url: "/",
          display: "standalone",
          background_color: "#FFFFFF",
          theme_color: "#000000",
          description: "Health Tracking made easierr",
        },
      }),
    ],
    resolve: {
      alias: {
        "@": new URL("./src", import.meta.url).pathname,
      },
    },
  };
});
