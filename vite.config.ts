import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import path from "node:path";

// In "singlefile" mode we inline every asset into one portable index.html
// so the design can be opened directly in a browser with no server.
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === "singlefile" ? [viteSingleFile()] : [])],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: mode === "singlefile" ? "dist-single" : "dist",
    chunkSizeWarningLimit: 3000,
  },
}));
