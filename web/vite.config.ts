import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

// Build-ul intră în ../static/app și e servit de FastAPI (fără Node pe laptopul de demo).
// FS_API: alt server pentru dezvoltare (de ex. o instanță de test pe alt port)
const API = process.env.FS_API ?? "http://localhost:8770"

/**
 * Harta e primul lucru de pe ecran, dar maplibre (1 MB) se încarcă dinamic, abia după ce pagina pornește:
 * îl cerem din HTML, în paralel cu restul codului (doar pagina centrului de comandă).
 */
function preloadMap(): Plugin {
  return {
    name: "preload-map",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        if (!ctx.bundle || !ctx.filename.endsWith("index.html")) return html
        const chunk = Object.values(ctx.bundle).find((c) => c.type === "chunk" && c.name === "maplibre-gl")
        if (!chunk) return html
        return html.replace("</head>", `  <link rel="modulepreload" crossorigin href="/static/app/${chunk.fileName}">\n  </head>`)
      },
    },
  }
}

export default defineConfig({
  base: "/static/app/",
  plugins: [react(), tailwindcss(), preloadMap()],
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
