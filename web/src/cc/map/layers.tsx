// Suprapunerile desenate de MapLibre (surse GeoJSON). Fiecare componentă ascultă doar partea ei din stare;
// datele sunt memorate, iar <Source> face setData doar când obiectul se schimbă.
import { useMemo } from "react"
import { Layer, Source } from "react-map-gl/maplibre"
import type { ExpressionSpecification } from "maplibre-gl"
import type { Feature, FeatureCollection, LineString, Point, Polygon } from "geojson"
import { useStore } from "@/lib/store"
import { useNow } from "@/lib/hooks"
import { camGeometry, cone, crowdPoints, FENCE, ll, rectPoly, ring, VENUE } from "./geo"
import { activeIncident, alertCams, camKeyOf, isFuture, parseCamKey, routeLines, zoneRisk } from "./model"
import { useMapUi } from "./mapStore"
import { palette, rgba } from "./palette"
import { SLOT } from "./style"

const vis = (on: boolean) => (on ? "visible" : "none") as "visible" | "none"
const fc = <G extends Polygon | LineString | Point>(features: Feature<G>[]): FeatureCollection<G> => ({ type: "FeatureCollection", features })
const LV = ["get", "lv"] as ExpressionSpecification

// ---------- zone: contur fin; riscul ca strălucire moale (chihlimbar ridicat, roșu critic, teal în prognoză) ----------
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

  const tone = ["case", ["get", "fc"], rgba(p.next), [">=", LV, 3], rgba(p.crit), [">=", LV, 2], rgba(p.warn), rgba(p.ink)] as ExpressionSpecification
  const hot = ["all", ["!", ["get", "nd"]], [">=", LV, 2]] as ExpressionSpecification
  return (
    <Source id="zones" type="geojson" data={data}>
      {/* un văl abia vizibil peste zonele cu risc */}
      <Layer
        id="zones-fill"
        type="fill"
        beforeId={SLOT.zones}
        filter={hot}
        layout={{ visibility: vis(on) }}
        paint={{ "fill-color": tone, "fill-opacity": ["match", LV, 2, 0.02, 0.03] }}
      />
      {/* strălucirea: o linie lată și estompată pe contur */}
      <Layer
        id="zones-glow"
        type="line"
        beforeId={SLOT.zones}
        filter={hot}
        layout={{ visibility: vis(on), "line-join": "round" }}
        paint={{ "line-color": tone, "line-opacity": ["match", LV, 2, 0.2, 0.26], "line-width": 12, "line-blur": 10 }}
      />
      <Layer
        id="zones-line"
        type="line"
        beforeId={SLOT.zones}
        filter={["all", ["!", ["get", "fc"]], ["!", ["get", "nd"]]]}
        layout={{ visibility: vis(on), "line-join": "round" }}
        paint={{ "line-color": tone, "line-opacity": ["match", LV, 0, 0.16, 1, 0.22, 0.85], "line-width": ["match", LV, 0, 0.8, 1, 0.8, 1.2] }}
      />
      <Layer
        id="zones-line-fc"
        type="line"
        beforeId={SLOT.zones}
        filter={["get", "fc"]}
        layout={{ visibility: vis(on), "line-join": "round" }}
        paint={{ "line-color": tone, "line-opacity": ["match", LV, 0, 0.18, 1, 0.3, 0.9], "line-width": ["match", LV, 0, 0.8, 1.2], "line-dasharray": [3, 2] }}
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
// culoarea vine din riscul zonei, ca peste tot: alb când e liniște, chihlimbar ridicat, roșu critic
const DEF_DENS: Record<string, number> = { stage_front: 3.2, stage_crowd: 1.6, food: 0.6, bar: 1.2, entrance: 0.9, toilets: 0.8, camping: 0.15 }
const HEAT = [
  { id: "crowd-calm", filter: ["<", LV, 2], tone: "ink", max: 0.18 },
  { id: "crowd-warn", filter: ["==", LV, 2], tone: "warn", max: 0.24 },
  { id: "crowd-crit", filter: [">=", LV, 3], tone: "crit", max: 0.26 },
] as const

export function CrowdLayer() {
  const graph = useStore((s) => s.graph)
  const risk = useStore((s) => s.risk)
  const mode = useStore((s) => s.mode)
  // în prognoză culoarea riscului o dau zonele (teal); mulțimea de acum rămâne neutră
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
          paint={{ "line-color": rgba(p.ink), "line-opacity": 0.38, "line-width": 1.2, "line-dasharray": [0.2, 2.6] }}
        />
      </Source>
      <Source id="walks" type="geojson" data={walks}>
        <Layer
          id="walks-crowd"
          type="line"
          beforeId={SLOT.site}
          filter={["!", ["get", "svc"]]}
          layout={{ "line-cap": "round" }}
          paint={{ "line-color": rgba(p.ink), "line-opacity": 0.08, "line-width": 1 }}
        />
        <Layer
          id="walks-svc"
          type="line"
          beforeId={SLOT.site}
          filter={["get", "svc"]}
          paint={{ "line-color": rgba(p.ink), "line-opacity": 0.1, "line-width": 1, "line-dasharray": [3, 2.5] }}
        />
      </Source>
      <Source id="stages" type="geojson" data={stages}>
        <Layer id="stages-fill" type="fill" beforeId={SLOT.site} paint={{ "fill-color": rgba(p.bg), "fill-opacity": 0.85 }} />
        <Layer id="stages-line" type="line" beforeId={SLOT.site} paint={{ "line-color": rgba(p.ink), "line-opacity": 0.55, "line-width": 1 }} />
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
          "fill-opacity": ["match", st, "alert", 0.16, "off", 0.01, 0.03],
        }}
      />
      <Layer
        id="cones-line"
        type="line"
        beforeId={SLOT.cams}
        layout={{ visibility: vis(on), "line-join": "round" }}
        paint={{
          "line-color": ["match", st, "alert", rgba(p.crit), rgba(p.ink)],
          "line-opacity": ["match", st, "alert", 0.85, "off", 0.1, 0.24],
          "line-width": 0.8,
        }}
      />
    </Source>
  )
}

// ---------- rutele echipelor ----------
// ca în referință: traseul echipei alb continuu, mutările punctate albe, drumul prin mulțime roșu punctat
export function RouteLayers() {
  const graph = useStore((s) => s.graph)
  const teams = useStore((s) => s.teams)
  const incidents = useStore((s) => s.incidents)
  const focus = useStore((s) => s.focus)
  // în 3D rutele se desenează ca panglici de lumină (Layer3D); aici rămâne doar raza de intervenție
  const flat = !useMapUi((s) => s.is3d)
  const p = palette()

  const active = activeIncident(incidents, focus)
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

  // raza de intervenție din jurul incidentului activ (cercul punctat din referință), ~30 m
  const ax = active?.x ?? null
  const ay = active?.y ?? null
  const radius = useMemo(() => {
    if (ax == null || ay == null) return fc<LineString>([])
    const R = 30 / VENUE.metersPerUnit
    const pts = Array.from({ length: 49 }, (_, k) => ll([ax + R * Math.cos((k / 48) * 2 * Math.PI), ay + R * Math.sin((k / 48) * 2 * Math.PI)]))
    return fc<LineString>([{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: pts } }])
  }, [ax, ay])

  const kind = ["get", "kind"] as ExpressionSpecification
  return (
    <>
      <Source id="inc-radius" type="geojson" data={radius}>
        <Layer
          id="inc-radius-line"
          type="line"
          beforeId={SLOT.routes}
          paint={{ "line-color": rgba(p.ink), "line-opacity": 0.45, "line-width": 1, "line-dasharray": [2, 3] }}
        />
      </Source>
      <Source id="routes" type="geojson" data={data}>
        <Layer
          id="routes-casing"
          type="line"
          beforeId={SLOT.routes}
          filter={["==", kind, "go"]}
          layout={{ "line-cap": "round", "line-join": "round", visibility: vis(flat) }}
          paint={{ "line-color": rgba(p.bg), "line-opacity": 0.55, "line-width": 8, "line-blur": 3 }}
        />
        <Layer
          id="routes-naive"
          type="line"
          beforeId={SLOT.routes}
          filter={["==", kind, "naive"]}
          layout={{ "line-cap": "round", "line-join": "round", visibility: vis(flat) }}
          paint={{ "line-color": rgba(p.crit), "line-opacity": 0.85, "line-width": 2, "line-dasharray": [2, 2.5] }}
        />
        <Layer
          id="routes-move"
          type="line"
          beforeId={SLOT.routes}
          filter={["==", kind, "move"]}
          layout={{ "line-join": "round", visibility: vis(flat) }}
          paint={{ "line-color": rgba(p.ink), "line-opacity": 0.6, "line-width": 1.6, "line-dasharray": [2.5, 2.5] }}
        />
        <Layer
          id="routes-go"
          type="line"
          beforeId={SLOT.routes}
          filter={["==", kind, "go"]}
          layout={{ "line-cap": "round", "line-join": "round", visibility: vis(flat) }}
          paint={{ "line-color": rgba(p.ink), "line-opacity": 0.95, "line-width": 3 }}
        />
      </Source>
    </>
  )
}
