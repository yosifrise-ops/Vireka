import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { inspectAttr } from "kimi-plugin-inspect-react";

// Keep the app shell and large shared infrastructure in independently cacheable chunks.
export default defineConfig({
  base: "./",
  plugins: [inspectAttr(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const moduleId = id.replace(/\\\\/g, "/");
          if (
            /\\/node_modules\\/(react|react-dom|scheduler|react-router|react-router-dom|@remix-run)\\//.test(moduleId)
          ) {
            return "framework-vendor";
          }
          if (moduleId.includes("/node_modules/@supabase/")) {
            return "supabase-vendor";
          }
          if (moduleId.includes("/node_modules/@tanstack/react-query/")) {
            return "query-vendor";
          }
          if (moduleId.includes("/node_modules/zustand/")) {
            return "state-vendor";
          }
        },
      },
    },
  },
});
