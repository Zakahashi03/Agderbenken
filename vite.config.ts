import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";  // ← legg til
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],  // ← legg til her
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});