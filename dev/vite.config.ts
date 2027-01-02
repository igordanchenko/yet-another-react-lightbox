import react from "@vitejs/plugin-react";
import autoprefixer from "autoprefixer";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  root: "dev",
  plugins: [react()],
  server: {
    allowedHosts: [".local"],
  },
  css: {
    postcss: {
      plugins: [autoprefixer()],
    },
  },
});
