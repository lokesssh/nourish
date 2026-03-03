import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    // Ensure service worker is not processed by Vite
    rollupOptions: {
      input: {
        main: "./index.html",
      },
    },
  },
  server: {
    port: 3000,
    // Required for PWA testing on local network (mobile devices)
    host: true,
  },
  // Copy public folder assets (including sw.js and manifest.json)
  publicDir: "public",
});
