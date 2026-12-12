// Suprapunerile desenate de MapLibre (surse GeoJSON). Fiecare componentă ascultă doar partea ei din stare;
// datele sunt memorate, iar <Source> face setData doar când obiectul se schimbă.
import { useEffect, useMemo } from "react"
import { Layer, Source, useMap } from "react-map-gl/maplibre"
import type { ExpressionSpecification } from "maplibre-gl"
import type { Feature, FeatureCollection, LineString, Point, Polygon } from "geojson"
import { useReducedMotion } from "motion/react"
import { useStore } from "@/lib/store"
import { useNow } from "@/lib/hooks"
import { camGeometry, cone, crowdPoints, FENCE, ll, rectPoly, ring } from "./geo"
import { activeIncident, alertCams, camKeyOf, isFuture, parseCamKey, routeLines, zoneRisk } from "./model"
import { useMapUi } from "./mapStore"
import { palette, rgba } from "./palette"
import { SLOT } from "./style"

const vis = (on: boolean) => (on ? "visible" : "none") as "visible" | "none"
const fc = <G extends Polygon | LineString | Point>(features: Feature<G>[]): FeatureCollection<G> => ({ type: "FeatureCollection", features })
const LV = ["get", "lv"] as ExpressionSpecification

// ---------- zone: contur abia vizibil când e liniște; auriu ridicat, roșu critic, magenta în prognoză ----------
export function ZoneLayers() {
  const graph = useStore((s) => s.graph)
  const risk = useStore((s) => s.risk)
  const view = useStore((s) => s.view)
  const fcStep = useStore((s) => s.fcStep)
  const on = useMapUi((s) => s.layers.zones)
  const p = palette()

  const data = useMemo(() => {
    if (!graph) return fc<Polygon>([])
    const future = isFuture(view, fcStep, risk)
    return fc<Polygon>(
      Object.entries(graph.zones).map(([id, z]) => {
        const { lv } = zoneRisk(risk, id, future, fcStep)
        // nd = fără date: doar un contur punctat, fără umplere
        return { type: "Feature", properties: { id, lv: lv ?? 0, nd: lv == null, fc: future }, geometry: { type: "Polygon", coordinates: [ring(z.poly)] } }
      })
    )
  }, [graph, risk, view, fcStep])

  const tone = ["case", ["get", "fc"], rgba(p.next), [">=", LV, 3], rgba(p.crit), [">=", LV, 1], rgba(p.warn), rgba(p.ink)] as ExpressionSpecification
  return (
    <Source id="zones" type="geojson" data={data}>
      <Layer
        id="zones-fill"
        type="fill"
        beforeId={SLOT.zones}
        layout={{ visibility: vis(on) }}
        paint={{
          "fill-color": tone,
          "fill-opacity": ["case", ["get", "nd"], 0, ["get", "fc"], ["match", LV, 1, 0.1, 2, 0.2, 3, 0.28, 0], ["match", LV, 1, 0.04, 2, 0.08, 3, 0.12, 0]],
        }}
      />
      <Layer
        id="zones-line"
        type="line"
        beforeId={SLOT.zones}
        filter={["all", ["!", ["get", "fc"]], ["!", ["get", "nd"]]]}
        layout={{ visibility: vis(on), "line-join": "round" }}
        paint={{ "line-color": tone, "line-opacity": ["match", LV, 0, 0.2, 1, 0.4, 0.95], "line-width": ["match", LV, 0, 1, 1, 1, 1.6] }}
      />
      <Layer
        id="zones-line-fc"
        type="line"
        beforeId={SLOT.zones}
        filter={["get", "fc"]}
        layout={{ visibility: vis(on), "line-join": "round" }}
        paint={{ "line-color": tone, "line-opacity": ["match", LV, 0, 0.2, 0.95], "line-width": ["match", LV, 0, 1, 1.6], "line-dasharray": [3, 2] }}
      />
      <Layer
        id="zones-line-nd"
        type="line"
        beforeId={SLOT.zones}
        filter={["all", ["!", ["get", "fc"]], ["get", "nd"]]}
        layout={{ visibility: vis(on) }}
        paint={{ "line-color": rgba(p.ink), "line-opacity": 0.22, "line-width": 1, "line-dasharray": [1, 3] }}
      />
    </Source>
  )
}

// ---------- mulțimea: hartă de căldură din densitatea pe zone (p/m²) ----------
// culoarea vine din riscul zonei, ca peste tot: alb când e liniște, auriu ridicat, roșu critic
const DEF_DENS: Record<string, number> = { stage_front: 3.2, stage_crowd: 1.6, food: 0.6, bar: 1.2, entrance: 0.9, toilets: 0.8, camping: 0.15 }
const HEAT = [
  { id: "crowd-calm", filter: ["<", LV, 2], tone: "ink", max: 0.26 },
  { id: "crowd-warn", filter: ["==", LV, 2], tone: "warn", max: 0.42 },
  { id: "crowd-crit", filter: [">=", LV, 3], tone: "crit", max: 0.5 },
] as const

export function CrowdLayer() {
  const graph = useStore((s) => s.graph)
  const risk = useStore((s) => s.risk)
  const mode = useStore((s) => s.mode)
  // în prognoză culoarea riscului o dau zonele (magenta); mulțimea de acum rămâne neutră
  const future = useStore((s) => isFuture(s.view, s.fcStep, s.risk))
  // în modul live arătăm mulțimea doar unde o măsoară o cameră
  const liveZones = useStore((s) =>
    s.mode === "live"
      ? Object.entries(s.risk?.zones ?? {})
          .filter(([, r]) => r.covered && r.dens != null)
          .map(([id]) => id)
          .sort()
          .join(",")
      : ""
  )
  const on = useMapUi((s) => s.layers.crowd)
  const p = palette()
  const pts = useMemo(() => (graph ? crowdPoints(graph) : []), [graph])

  const data = useMemo(() => {
    if (!graph) return fc<Point>([])
    const allowed = mode === "live" ? new Set(liveZones.split(",").filter(Boolean)) : null
    const feats: Feature<Point>[] = []
    for (const q of pts) {
      if (allowed && !allowed.has(q.zone)) continue
      const r = risk?.zones[q.zone]
      if (r?.covered === false) continue
      const dens = r?.dens ?? DEF_DENS[graph.zones[q.zone]?.type] ?? 0.5
      const w = Math.min(1, dens / 4) * q.k
      if (w < 0.01) continue
      const lv = future ? 0 : (zoneRisk(risk, q.zone, false, 0).lv ?? 0)
      feats.push({ type: "Feature", properties: { w, lv }, geometry: { type: "Point", coordinates: ll([q.x, q.y]) } })
    }
    return fc(feats)
  }, [graph, pts, risk, mode, liveZones, future])

  return (
    <Source id="crowd" type="geojson" data={data}>
      {HEAT.map((h) => (
        <Layer
          key={h.id}
          id={h.id}
          type="heatmap"
          beforeId={SLOT.crowd}
          filter={h.filter as unknown as ExpressionSpecification}
          layout={{ visibility: vis(on) }}
          paint={{
            "heatmap-weight": ["get", "w"],
            "heatmap-intensity": 1,
            // grila e de ~7 m; raza crește cu zoomul ca densitatea să nu se schimbe la apropiere
            "heatmap-radius": ["interpolate", ["exponential", 2], ["zoom"], 14, 4.8, 20, 307],
            "heatmap-color": [
              "interpolate",
              ["linear"],
              ["heatmap-density"],
              0, rgba(p[h.tone], 0),
              0.2, rgba(p[h.tone], h.max * 0.12),
              0.5, rgba(p[h.tone], h.max * 0.3),
              0.8, rgba(p[h.tone], h.max * 0.52),
              1, rgba(p[h.tone], h.max * 0.66),
            ],
          }}
        />
      ))}
    </Source>
  )
}

// ---------- amplasamentul: aleile, gardul, scenele ----------
export function SiteLayers() {
  const graph = useStore((s) => s.graph)
  const p = palette()

  const walks = useMemo(() => {
    if (!graph) return fc<LineString>([])
    return fc<LineString>(
      graph.edges
        .filter((e) => graph.nodes[e.a] && graph.nodes[e.b])
        .map((e) => {
          const a = graph.nodes[e.a]
          const b = graph.nodes[e.b]
          return { type: "Feature", properties: { svc: e.zone == null }, geometry: { type: "LineString", coordinates: [ll([a.x, a.y]), ll([b.x, b.y])] } }
        })
    )
  }, [graph])

  const fence = useMemo(
    () =>
      fc<Polygon>([
        { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [ring(rectPoly(FENCE.x0, FENCE.y0, FENCE.x1 - FENCE.x0, FENCE.y1 - FENCE.y0))] } },
      ]),
    []
  )

  const stages = useMemo(
    () =>
      fc<Polygon>(
        (graph?.stages ?? []).map((s) => ({
          type: "Feature",
          properties: { name: s.name },
          geometry: { type: "Polygon", coordinates: [ring(rectPoly(...s.rect))] },
        }))
      ),
    [graph]
  )

  return (
    <>
      <Source id="fence" type="geojson" data={fence}>
        <Layer
          id="fence-line"
          type="line"
          beforeId={SLOT.site}
          layout={{ "line-cap": "round", "line-join": "round" }}
          paint={{ "line-color": rgba(p.ink), "line-opacity": 0.4, "line-width": 1.4, "line-dasharray": [0.2, 2.6] }}
        />
      </Source>
      <Source id="walks" type="geojson" data={walks}>
        <Layer
          id="walks-crowd"
          type="line"
          beforeId={SLOT.site}
          filter={["!", ["get", "svc"]]}
          layout={{ "line-cap": "round" }}
          paint={{ "line-color": rgba(p.ink), "line-opacity": 0.12, "line-width": 1 }}
        />
        <Layer
          id="walks-svc"
          type="line"
          beforeId={SLOT.site}
          filter={["get", "svc"]}
          paint={{ "line-color": rgba(p.ink), "line-opacity": 0.14, "line-width": 1, "line-dasharray": [3, 2.5] }}
        />
      </Source>
      <Source id="stages" type="geojson" data={stages}>
        <Layer id="stages-fill" type="fill" beforeId={SLOT.site} paint={{ "fill-color": rgba(p.s3), "fill-opacity": 0.96 }} />
        <Layer id="stages-line" type="line" beforeId={SLOT.site} paint={{ "line-color": rgba(p.ink), "line-opacity": 0.5, "line-width": 1 }} />
      </Source>
    </>
  )
}

// ---------- conurile de vedere ale camerelor ----------
export function ConeLayer() {
  const graph = useStore((s) => s.graph)
  const incidents = useStore((s) => s.incidents)
  const focus = useStore((s) => s.focus)
  // camerele se schimbă la fiecare 250 ms; ne interesează doar zona, tipul și starea
  const camKey = useStore((s) => camKeyOf(s.cams))
  const on = useMapUi((s) => s.layers.cams)
  const now = useNow(2000)
  const p = palette()

  const data = useMemo(() => {
    if (!graph || !camKey) return fc<Polygon>([])
    const cams = parseCamKey(camKey)
    const geo = camGeometry(graph, cams)
    const hot = alertCams(incidents, activeIncident(incidents, focus), now)
    return fc<Polygon>(
      Object.entries(geo).map(([id, c]) => ({
        type: "Feature",
        properties: { id, st: hot.has(id) ? "alert" : cams[id].live ? "live" : "off" },
        geometry: { type: "Polygon", coordinates: [cone(c.m, c.t, c.R, c.half)] },
      }))
    )
  }, [graph, camKey, incidents, focus, now])

  const st = ["get", "st"] as ExpressionSpecification
  return (
    <Source id="cones" type="geojson" data={data}>
      <Layer
        id="cones-fill"
        type="fill"
        beforeId={SLOT.cams}
        layout={{ visibility: vis(on) }}
        paint={{
          "fill-color": ["match", st, "alert", rgba(p.crit), rgba(p.ink)],
          "fill-opacity": ["match", st, "alert", 0.2, "off", 0.025, 0.07],
        }}
      />
      <Layer
        id="cones-line"
        type="line"
        beforeId={SLOT.cams}
        layout={{ visibility: vis(on), "line-join": "round" }}
        paint={{
          "line-color": ["match", st, "alert", rgba(p.crit), rgba(p.ink)],
          "line-opacity": ["match", st, "alert", 0.9, "off", 0.16, 0.38],
          "line-width": 1,
        }}
      />
    </Source>
  )
}

// ---------- rutele echipelor ----------
// pașii liniei punctate care „curge” spre incident (aceeași lungime totală, deplasată)
const DASH_SEQ: number[][] = [
  [0, 4, 3], [0.5, 4, 2.5], [1, 4, 2], [1.5, 4, 1.5], [2, 4, 1], [2.5, 4, 0.5], [3, 4, 0],
  [0, 0.5, 3, 3.5], [0, 1, 3, 3], [0, 1.5, 3, 2.5], [0, 2, 3, 2], [0, 2.5, 3, 1.5], [0, 3, 3, 1], [0, 3.5, 3, 0.5],
]

export function RouteLayers() {
  const graph = useStore((s) => s.graph)
  const teams = useStore((s) => s.teams)
  const incidents = useStore((s) => s.incidents)
  const focus = useStore((s) => s.focus)
  const p = palette()

  const lines = useMemo(() => (graph ? routeLines(graph, teams, incidents, activeIncident(incidents, focus)) : []), [graph, teams, incidents, focus])
  // același traseu → același obiect: nu retrimitem datele la fiecare pas al serverului
  const key = lines.map((l) => `${l.kind}:${l.pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ")}`).join("|")
  const data = useMemo(
    () =>
      fc<LineString>(
        key
          ? key.split("|").map((part) => {
              const [kind, pts] = part.split(":")
              return {
                type: "Feature",
                properties: { kind },
                geometry: { type: "LineString", coordinates: pts.split(" ").map((s) => ll(s.split(",").map(Number) as [number, number])) },
              }
            })
          : []
      ),
    [key]
  )
  const hasGo = lines.some((l) => l.kind === "go")
  useDashFlow("routes-flow", hasGo)

  const kind = ["get", "kind"] as ExpressionSpecification
  return (
    <Source id="routes" type="geojson" data={data}>
      <Layer
        id="routes-casing"
        type="line"
        beforeId={SLOT.routes}
        filter={["!=", kind, "naive"]}
        layout={{ "line-cap": "round", "line-join": "round" }}
        paint={{ "line-color": rgba(p.bg), "line-opacity": 0.7, "line-width": 7 }}
      />
      <Layer
        id="routes-naive"
        type="line"
        beforeId={SLOT.routes}
        filter={["==", kind, "naive"]}
        layout={{ "line-cap": "round", "line-join": "round" }}
        paint={{ "line-color": rgba(p.crit), "line-opacity": 0.5, "line-width": 1.5, "line-dasharray": [1.5, 2.5] }}
      />
      <Layer
        id="routes-base"
        type="line"
        beforeId={SLOT.routes}
        filter={["!=", kind, "naive"]}
        layout={{ "line-cap": "round", "line-join": "round" }}
        paint={{ "line-color": rgba(p.go), "line-opacity": ["match", kind, "go", 0.35, 0.3], "line-width": 2.5 }}
      />
      <Layer
        id="routes-flow"
        type="line"
        beforeId={SLOT.routes}
        filter={["==", kind, "go"]}
        layout={{ "line-join": "round" }}
        paint={{ "line-color": rgba(p.go), "line-width": 2.5, "line-dasharray": DASH_SEQ[0] }}
      />
    </Source>
  )
}

/** mută liniuțele rutei active (requestAnimationFrame); fără animație dacă utilizatorul a cerut mișcare redusă */
function useDashFlow(layerId: string, active: boolean) {
  const { current: ref } = useMap()
  const reduce = useReducedMotion()
  useEffect(() => {
    const map = ref?.getMap()
    if (!map || !active || reduce) return
    let raf = 0
    let last = -1
    const tick = (t: number) => {
      const step = Math.floor(t / 65) % DASH_SEQ.length
      if (step !== last && map.getLayer(layerId)) {
        last = step
        map.setPaintProperty(layerId, "line-dasharray", DASH_SEQ[step])
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [ref, active, reduce, layerId])
}
