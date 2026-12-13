// Straturile în relief (fill-extrusion): amplasamentul festivalului, mulțimea ca bare 3D, zidurile zonelor cu risc
// și stâlpii camerelor. Geometria se trimite o singură dată; ce se schimbă des (densitatea, riscul) intră în
// feature-state sau în expresiile de culoare și înălțime, deci harta nu re-taie datele.
import { useEffect, useMemo } from "react"
import { Layer, Source, useMap } from "react-map-gl/maplibre"
import type { ExpressionSpecification } from "maplibre-gl"
import type { Feature, FeatureCollection, Polygon } from "geojson"
import { useStore } from "@/lib/store"
import { useNow } from "@/lib/hooks"
import type { Pt } from "@/lib/types"
import { camGeometry, ll, VENUE } from "./geo"
import { activeIncident, alertCams, camKeyOf, DEF_DENS, isFuture, parseCamKey, zoneRisk } from "./model"
import { useMapUi } from "./mapStore"
import { mix, palette, rgba, type RGB } from "./palette"
import { SLOT } from "./style"
import { boxesFC, buildTwin, crowdColumns, wallRing, type Part } from "./twin"

const vis = (on: boolean) => (on ? "visible" : "none") as "visible" | "none"
const GET = (k: string) => ["get", k] as ExpressionSpecification
const M = 1 / VENUE.metersPerUnit

/** un pătrat de latură 2·r (unități locale) în jurul unui punct, ca poligon GeoJSON */
const square = (p: Pt, r: number): [number, number][] => {
  const q: Pt[] = [
    [p[0] - r, p[1] - r],
    [p[0] + r, p[1] - r],
    [p[0] + r, p[1] + r],
    [p[0] - r, p[1] + r],
    [p[0] - r, p[1] - r],
  ]
  return q.map(ll)
}

/** match pe o proprietate; MapLibre cere cel puțin o ramură, deci fără date întoarcem valoarea implicită */
function matchOn<T extends string | number>(key: string, map: Record<string, T>, fallback: T): ExpressionSpecification | T {
  const pairs = Object.entries(map).flatMap(([k, v]) => [k, v])
  if (!pairs.length) return fallback
  return ["match", GET(key), ...pairs, fallback] as unknown as ExpressionSpecification
}

// ---------- amplasamentul: scenele, corturile, toaletele, porțile, gardul, campingul ----------
export function TwinLayers() {
  const graph = useStore((s) => s.graph)
  const p = palette()
  const twin = useMemo(() => (graph ? buildTwin(graph) : null), [graph])
  const solid = useMemo(() => boxesFC(twin?.boxes ?? []), [twin])
  const fence = useMemo(() => boxesFC(twin?.fence ?? []), [twin])

  // tonuri de noapte: suprafețe gri reci, acoperișurile puțin mai deschise, ecranele LED cele mai deschise
  const tone: Record<Part, RGB> = {
    deck: mix(p.s3, p.ink, 0.12),
    truss: mix(p.s3, p.ink, 0.28),
    roof: mix(p.s3, p.ink, 0.3),
    screen: mix(p.s3, p.ink, 0.62),
    pa: mix(p.bg, p.s3, 0.6),
    tent: mix(p.s3, p.ink, 0.36),
    kiosk: mix(p.s3, p.ink, 0.2),
    cabin: mix(p.s3, p.ink, 0.24),
    med: mix(p.s3, p.ink, 0.74),
    gate: mix(p.s3, p.ink, 0.42),
    camp: mix(p.s3, p.ink, 0.22),
  }
  const color = matchOn("part", Object.fromEntries(Object.entries(tone).map(([k, c]) => [k, rgba(c)])), rgba(tone.deck))

  return (
    <>
      <Source id="twin" type="geojson" data={solid}>
        <Layer
          id="twin-solid"
          type="fill-extrusion"
          beforeId={SLOT.twin}
          paint={{ "fill-extrusion-color": color, "fill-extrusion-base": GET("base"), "fill-extrusion-height": GET("top"), "fill-extrusion-opacity": 1 }}
        />
      </Source>
      <Source id="twin-fence" type="geojson" data={fence}>
        <Layer
          id="twin-fence"
          type="fill-extrusion"
          beforeId={SLOT.twin}
          paint={{ "fill-extrusion-color": rgba(tone.gate), "fill-extrusion-base": 0, "fill-extrusion-height": GET("top"), "fill-extrusion-opacity": 0.5 }}
        />
      </Source>
    </>
  )
}

// ---------- mulțimea: bare 3D pe o grilă, înălțimea = densitatea zonei (p/m²), culoarea = riscul ----------
// Densitatea se schimbă la fiecare pas al serverului: o punem în feature-state (fără să re-tăiem geometria).
export function CrowdColumns() {
  const { current: ref } = useMap()
  const graph = useStore((s) => s.graph)
  const risk = useStore((s) => s.risk)
  const mode = useStore((s) => s.mode)
  const future = useStore((s) => isFuture(s.view, s.fcStep, s.risk))
  const on = useMapUi((s) => s.layers.crowd && s.view3d)
  const p = palette()

  const cols = useMemo(() => (graph ? crowdColumns(graph, buildTwin(graph).keepOut) : []), [graph])
  const data = useMemo(
    (): FeatureCollection<Polygon> => ({
      type: "FeatureCollection",
      features: cols.map(
        (c, i): Feature<Polygon> => ({
          type: "Feature",
          id: i,
          properties: { zone: c.zone, k: c.k },
          geometry: { type: "Polygon", coordinates: [[...c.poly.map(ll), ll(c.poly[0])]] },
        })
      ),
    }),
    [cols]
  )

  // pe zone: înălțimea barelor (m) și nivelul de risc; un șir stabil, ca să nu lucrăm degeaba
  const key = useMemo(() => {
    if (!graph) return ""
    const parts: string[] = []
    for (const [id, z] of Object.entries(graph.zones)) {
      if (z.type === "camping") continue
      const r = risk?.zones[id]
      if (r?.covered === false) continue
      // în Live arătăm mulțimea doar unde o măsoară o cameră
      if (mode === "live" && !(r?.covered && r.dens != null)) continue
      const dens = Math.min(6, r?.dens ?? DEF_DENS[z.type] ?? 0.5)
      const lv = future ? 0 : (zoneRisk(risk, id, false, 0).lv ?? 0)
      // ~1,5 m pe fiecare persoană/m²: fața scenei (3–4 p/m²) urcă la ~6–8 m, sub acoperișul scenei
      parts.push(`${id}:${Math.max(0.25, dens * 1.5).toFixed(1)}:${lv}`)
    }
    return parts.join(";")
  }, [graph, risk, mode, future])
  const zones = useMemo(() => (key ? key.split(";").map((s) => s.split(":")[0]) : []), [key])

  useEffect(() => {
    const map = ref?.getMap()
    if (!map) return
    const want = new Map(key ? key.split(";").map((s) => [s.split(":")[0], s] as const) : [])
    const apply = () => {
      if (!map.getSource("crowd3d")) return false
      cols.forEach((c, i) => {
        const v = want.get(c.zone)
        if (!v) return
        const [, h, lv] = v.split(":")
        map.setFeatureState({ source: "crowd3d", id: i }, { h: Number(h), lv: Number(lv) })
      })
      return true
    }
    if (apply()) return
    // sursa încă nu e pe hartă (prima randare): încercăm din nou când e gata
    const retry = () => {
      if (apply()) map.off("sourcedata", retry)
    }
    map.on("sourcedata", retry)
    return () => {
      map.off("sourcedata", retry)
    }
  }, [ref, cols, key])

  const H = ["coalesce", ["feature-state", "h"], 0] as ExpressionSpecification
  const LVS = ["coalesce", ["feature-state", "lv"], 0] as ExpressionSpecification
  const calm = mix(p.s3, p.ink, 0.5)
  return (
    <Source id="crowd3d" type="geojson" data={data}>
      <Layer
        id="crowd-cols"
        type="fill-extrusion"
        beforeId={SLOT.twin}
        filter={["in", GET("zone"), ["literal", zones]] as ExpressionSpecification}
        layout={{ visibility: vis(on) }}
        paint={{
          "fill-extrusion-color": [
            "case",
            [">=", LVS, 3],
            rgba(p.crit),
            [">=", LVS, 2],
            rgba(p.warn),
            ["interpolate", ["linear"], H, 0, rgba(calm), 6, rgba(mix(calm, p.ink, 0.5))],
          ] as ExpressionSpecification,
          "fill-extrusion-height": ["*", GET("k"), H] as ExpressionSpecification,
          "fill-extrusion-base": 0,
          "fill-extrusion-opacity": 0.82,
        }}
      />
    </Source>
  )
}

// ---------- zonele cu risc: un zid translucid pe contur (chihlimbar ridicat, roșu critic, teal în prognoză) ----------
export function ZoneWalls() {
  const graph = useStore((s) => s.graph)
  const risk = useStore((s) => s.risk)
  const view = useStore((s) => s.view)
  const fcStep = useStore((s) => s.fcStep)
  const on = useMapUi((s) => s.layers.zones && s.view3d)
  const p = palette()

  const data = useMemo((): FeatureCollection<Polygon> => {
    if (!graph) return { type: "FeatureCollection", features: [] }
    return {
      type: "FeatureCollection",
      features: Object.entries(graph.zones).map(
        ([id, z]): Feature<Polygon> => ({
          type: "Feature",
          properties: { id },
          geometry: { type: "Polygon", coordinates: wallRing(z.poly).map((r) => [...r.map(ll), ll(r[0])]) },
        })
      ),
    }
  }, [graph])

  const key = useMemo(() => {
    if (!graph) return ""
    const future = isFuture(view, fcStep, risk)
    return Object.keys(graph.zones)
      .map((id) => `${id}:${zoneRisk(risk, id, future, fcStep).lv ?? -1}:${future ? 1 : 0}`)
      .join(";")
  }, [graph, risk, view, fcStep])

  const { paint, hot } = useMemo(() => {
    const height: Record<string, number> = {}
    const color: Record<string, string> = {}
    const hot: string[] = []
    for (const part of key ? key.split(";") : []) {
      const [id, l, f] = part.split(":")
      const lv = Number(l)
      if (lv < 2) continue
      hot.push(id)
      height[id] = lv >= 3 ? 7 : 3.5
      color[id] = rgba(f === "1" ? p.next : lv >= 3 ? p.crit : p.warn)
    }
    return {
      hot,
      paint: {
        "fill-extrusion-color": matchOn("id", color, rgba(p.warn)),
        "fill-extrusion-height": matchOn("id", height, 0),
        "fill-extrusion-base": 0,
        "fill-extrusion-opacity": 0.42,
      },
    }
  }, [key, p])

  return (
    <Source id="zone-walls" type="geojson" data={data}>
      <Layer
        id="zone-walls"
        type="fill-extrusion"
        beforeId={SLOT.twin}
        filter={["in", GET("id"), ["literal", hot]] as ExpressionSpecification}
        layout={{ visibility: vis(on) }}
        paint={paint}
      />
    </Source>
  )
}

// ---------- camerele: stâlpul pe care sunt montate și capul camerei ----------
export function CamPoles() {
  const graph = useStore((s) => s.graph)
  const incidents = useStore((s) => s.incidents)
  const focus = useStore((s) => s.focus)
  const camKey = useStore((s) => camKeyOf(s.cams))
  const on = useMapUi((s) => s.layers.cams && s.view3d)
  const now = useNow(2000)
  const p = palette()

  const hotKey = useMemo(() => [...alertCams(incidents, activeIncident(incidents, focus), now)].sort().join(","), [incidents, focus, now])
  const data = useMemo((): FeatureCollection<Polygon> => {
    if (!graph || !camKey) return { type: "FeatureCollection", features: [] }
    const cams = parseCamKey(camKey)
    const geo = camGeometry(graph, cams)
    const hot = new Set(hotKey.split(","))
    const feats: Feature<Polygon>[] = []
    for (const [id, c] of Object.entries(geo)) {
      const st = hot.has(id) ? "alert" : cams[id].live ? "live" : "off"
      feats.push({ type: "Feature", properties: { st, base: 0, top: 6.5 }, geometry: { type: "Polygon", coordinates: [square(c.m, 0.25 * M)] } })
      // capul camerei, ușor deplasat spre direcția în care privește
      const a = Math.atan2(c.t[1] - c.m[1], c.t[0] - c.m[0])
      const h: Pt = [c.m[0] + Math.cos(a) * 0.5 * M, c.m[1] + Math.sin(a) * 0.5 * M]
      feats.push({ type: "Feature", properties: { st, base: 6.3, top: 7.2 }, geometry: { type: "Polygon", coordinates: [square(h, 0.6 * M)] } })
    }
    return { type: "FeatureCollection", features: feats }
  }, [graph, camKey, hotKey])

  return (
    <Source id="cam-poles" type="geojson" data={data}>
      <Layer
        id="cam-poles"
        type="fill-extrusion"
        beforeId={SLOT.twin}
        layout={{ visibility: vis(on) }}
        paint={{
          "fill-extrusion-color": ["match", GET("st"), "alert", rgba(p.crit), "live", rgba(mix(p.s3, p.ink, 0.7)), rgba(mix(p.s3, p.ink, 0.35))],
          "fill-extrusion-base": GET("base"),
          "fill-extrusion-height": GET("top"),
          "fill-extrusion-opacity": 1,
        }}
      />
    </Source>
  )
}
