// Stilul de bază: uscat și mare desenate de noi (merg fără internet), peste ele imaginea satelitară
// întunecată și desaturată pentru camera de comandă de noapte. Etichetele sunt ale noastre (HTML), nu din dale.
// Volumele (scenele, corturile, mulțimea) se luminează din `light`; în vederea înclinată, `sky` stinge orizontul.
import type { StyleSpecification } from "maplibre-gl"
import { SEA_RING } from "./geo"
import { palette, rgba } from "./palette"

export const ESRI_TILES = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"

/**
 * Straturi-reper goale: suprapunerile se inserează înaintea lor (beforeId), deci ordinea rămâne aceeași
 * oricând s-ar monta sau reface un strat.
 */
export const SLOT = {
  zones: "slot-zones",
  crowd: "slot-crowd",
  site: "slot-site",
  cams: "slot-cams",
  twin: "slot-twin",
  routes: "slot-routes",
} as const

let cached: StyleSpecification | null = null

export function baseStyle(): StyleSpecification {
  if (cached) return cached
  const p = palette()
  const slot = (id: string) => ({ id, type: "background" as const, layout: { visibility: "none" as const } })
  cached = {
    version: 8,
    // lumina volumelor vine din spatele operatorului, puțin din stânga: fețele spre public se citesc, laturile se umbresc
    light: { anchor: "viewport", position: [1.4, 205, 38], color: "#ffffff", intensity: 0.42 },
    // spre orizont (vederea înclinată) satelitul se stinge în fundalul de noapte, fără o linie de cer
    sky: {
      "sky-color": rgba(p.bg),
      "horizon-color": rgba(p.s1),
      "fog-color": rgba(p.bg),
      "sky-horizon-blend": 0.6,
      "horizon-fog-blend": 0.7,
      "fog-ground-blend": 0.82,
      "atmosphere-blend": 0,
    },
    sources: {
      sea: {
        type: "geojson",
        data: { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [SEA_RING] } },
      },
      sat: {
        type: "raster",
        tiles: [ESRI_TILES],
        tileSize: 256,
        // peste 18 imaginile de aici nu mai au detalii, doar se mărește aceeași dală
        maxzoom: 18,
        attribution: "Imagini satelitare: Esri, Maxar, Earthstar Geographics",
      },
    },
    layers: [
      { id: "land", type: "background", paint: { "background-color": rgba(p.land) } },
      { id: "sea", type: "fill", source: "sea", paint: { "fill-color": rgba(p.sea), "fill-antialias": true } },
      {
        id: "sat",
        type: "raster",
        source: "sat",
        // ca în referință: relief gri-verzui, foarte întunecat, apa aproape neagră
        paint: {
          "raster-brightness-min": 0.02,
          "raster-brightness-max": 0.34,
          "raster-saturation": -0.72,
          "raster-contrast": 0.12,
          "raster-fade-duration": 250,
        },
      },
      slot(SLOT.zones),
      slot(SLOT.crowd),
      slot(SLOT.site),
      slot(SLOT.cams),
      slot(SLOT.twin),
      slot(SLOT.routes),
    ],
  }
  return cached
}
