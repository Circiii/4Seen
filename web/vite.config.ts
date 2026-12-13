import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// Build-ul intră în ../static/app și e servit de FastAPI (fără Node pe laptopul de demo).
// FS_API: alt server pentru dezvoltare (de ex. o instanță de test pe alt port)
const API = process.env.FS_API ?? "http://localhost:8770"

export default defineConfig({
  base: "/static/app/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": resolve(import.meta.dirname, "./src") },
  },
  build: {
    outDir: resolve(import.meta.dirname, "../static/app"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, "index.html"),
        team: resolve(import.meta.dirname, "team.html"),
        camera: resolve(import.meta.dirname, "camera.html"),
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": API,
      "/qr.svg": API,
      "/stream": API,
      "/snap": API,
      "/static/clips": API,
      "/ws": { target: API, ws: true },
    },
  },
})
