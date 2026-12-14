import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    svgr(),
  ],
  base: '/pdf-editor/',
  resolve: {
    alias: {
      "@assets": path.resolve(import.meta.dirname, "./src/assets"),
      "@hooks": path.resolve(import.meta.dirname, "./src/hooks"),
      "@components": path.resolve(import.meta.dirname, "./src/components"),
      "@infrastructure": path.resolve(import.meta.dirname, "./src/infrastructure"),
    },
  },
});