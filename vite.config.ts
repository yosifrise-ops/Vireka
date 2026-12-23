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
          const moduleId = id.split(path.sep).join("/");
          const isPackage = (name: string) => moduleId.includes(`/node_modules/${name}/`);
          if (
            ["react", "react-dom", "scheduler", "react-router", "react-router-dom"].some(isPackage) ||
            moduleId.includes("/node_modules/@remix-run/")
          ) {
            return "framework-vendor";
          }
          if (moduleId.includes("/node_modules/@supabase/")) return "supabase-vendor";
          if (isPackage("@tanstack/react-query")) return "query-vendor";
          if (isPackage("zustand")) return "state-vendor";
        },
      },
    },
  },
});
