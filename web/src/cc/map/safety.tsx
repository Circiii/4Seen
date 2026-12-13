// Traseele de siguranță pe hartă (strat separat, al lor): planul de evacuare (fluxurile fiecărei zone spre
// ieșiri, cu săgeți, grosimea după câți oameni merg pe acolo), ieșirile cu timpul lor de golire, razele
// incidentelor ocolite și, pe ruta echipei, timpii celor două drumuri: cel mai rapid și cel scurt prin mulțime.
import { useMemo } from "react"
import { Layer, Marker, Source } from "react-map-gl/maplibre"
import type { ExpressionSpecification } from "maplibre-gl"
import type { Feature, FeatureCollection, LineString, Polygon } from "geojson"
import { useStore } from "@/lib/store"
import { mmss } from "@/lib/format"
import { cn } from "@/lib/utils"
import type { Egress, Graph, Pt } from "@/lib/types"
import { clearTone, minutes, people, useSafety } from "@/cc/safety/store"
import { ll, ring, toLngLat } from "./geo"
import { activeIncident, routeLines } from "./model"
import { palette, rgba } from "./palette"
import { SLOT } from "./style"

const fc = <G extends LineString | Polygon>(features: Feature<G>[]): FeatureCollection<G> => ({ type: "FeatureCollection", features })

/** punctul de la fracția f din lungimea liniei și direcția ei acolo */
function along(pts: Pt[], f: number): { at: Pt; dir: Pt } {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]))
  let left = f * seg.reduce((a, b) => a + b, 0)
  for (let i = 0; i < seg.length; i++) {
    if (left <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(1, left / seg[i]) : 0
      const [a, b] = [pts[i], pts[i + 1]]
      return { at: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], dir: seg[i] ? [(b[0] - a[0]) / seg[i], (b[1] - a[1]) / seg[i]] : [1, 0] }
    }
    left -= seg[i]
  }
  return { at: pts[0], dir: [1, 0] }
}

/** săgeți mici (triunghiuri) la fiecare ~40 u de-a lungul traseului, în sensul mersului */
function arrows(pts: Pt[], size: number): Pt[][] {
  const len = pts.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0)
  const out: Pt[][] = []
  const n = Math.max(1, Math.floor(len / 40))
  for (let k = 0; k < n; k++) {
    const { at, dir } = along(pts, (k + 0.6) / n)
    const [dx, dy] = dir
    const tip: Pt = [at[0] + dx * size, at[1] + dy * size]
    const l: Pt = [at[0] - dx * size * 0.6 - dy * size * 0.75, at[1] - dy * size * 0.6 + dx * size * 0.75]
    const r: Pt = [at[0] - dx * size * 0.6 + dy * size * 0.75, at[1] - dy * size * 0.6 - dx * size * 0.75]
    out.push([tip, l, r])
  }
  return out
}

function circle(x: number, y: number, r: number): Pt[] {
  return Array.from({ length: 48 }, (_, k) => [x + r * Math.cos((k / 48) * 2 * Math.PI), y + r * Math.sin((k / 48) * 2 * Math.PI)] as Pt)
}

function evacFeatures(g: Graph | null, e: Egress | undefined, sel: string | null) {
  const flows: Feature<LineString>[] = []
  const heads: Feature<Polygon>[] = []
  const danger: Feature<Polygon>[] = []
  const closed: Feature<LineString>[] = []
  if (!g || !e) return { flows: fc(flows), heads: fc(heads), danger: fc(danger), closed: fc(closed) }
  const node = (n: string): Pt | null => (g.nodes[n] ? [g.nodes[n].x, g.nodes[n].y] : null)
  const most = Math.max(1, ...Object.values(e.zones).flatMap((z) => z.splits.map((s) => s.people)))
  for (const [zid, z] of Object.entries(e.zones)) {
    for (const s of z.splits) {
      const pts = s.path.map(node).filter((p): p is Pt => !!p)
      if (pts.length < 2) continue
      const w = 1.4 + 4.2 * Math.sqrt(s.people / most)
      const props = { w, sel: zid === sel, dim: sel != null && zid !== sel }
      flows.push({ type: "Feature", properties: props, geometry: { type: "LineString", coordinates: pts.map(ll) } })
      for (const tri of arrows(pts, 4 + w * 0.9)) heads.push({ type: "Feature", properties: props, geometry: { type: "Polygon", coordinates: [ring(tri)] } })
    }
  }
  for (const d of e.dangers) danger.push({ type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [ring(circle(d.x, d.y, d.r))] } })
  for (const [a, b] of e.closed) {
    const pa = node(a)
    const pb = node(b)
    if (pa && pb) closed.push({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [ll(pa), ll(pb)] } })
  }
  return { flows: fc(flows), heads: fc(heads), danger: fc(danger), closed: fc(closed) }
}

const SEL = ["get", "sel"] as ExpressionSpecification
const DIM = ["get", "dim"] as ExpressionSpecification

/** fluxurile de evacuare (teal: culoarea planificării), razele incidentelor și aleile închise */
export function EvacLayer() {
  const on = useSafety((s) => s.evac)
  const sel = useSafety((s) => s.zone)
  const graph = useStore((s) => s.graph)
  const eg = useStore((s) => s.risk?.egress)
  const p = palette()
  const d = useMemo(() => (on ? evacFeatures(graph, eg, sel) : evacFeatures(null, undefined, null)), [on, graph, eg, sel])
  const op = ["case", SEL, 1, DIM, 0.22, 0.78] as ExpressionSpecification

  return (
    <>
      <Source id="evac-danger" type="geojson" data={d.danger}>
        <Layer id="evac-danger-fill" type="fill" beforeId={SLOT.routes} paint={{ "fill-color": rgba(p.crit), "fill-opacity": 0.07 }} />
        <Layer id="evac-danger-line" type="line" beforeId={SLOT.routes} paint={{ "line-color": rgba(p.crit), "line-opacity": 0.7, "line-width": 1.2, "line-dasharray": [2, 2] }} />
      </Source>
      <Source id="evac-closed" type="geojson" data={d.closed}>
        <Layer id="evac-closed-line" type="line" beforeId={SLOT.routes} layout={{ "line-cap": "round" }} paint={{ "line-color": rgba(p.crit), "line-opacity": 0.85, "line-width": 2, "line-dasharray": [0.6, 1.8] }} />
      </Source>
      <Source id="evac-flows" type="geojson" data={d.flows}>
        <Layer
          id="evac-flow-casing"
          type="line"
          beforeId={SLOT.routes}
          layout={{ "line-cap": "round", "line-join": "round" }}
          paint={{ "line-color": rgba(p.bg), "line-opacity": ["case", DIM, 0.15, 0.45], "line-width": ["+", ["get", "w"], 5], "line-blur": 3 }}
        />
        <Layer
          id="evac-flow"
          type="line"
          beforeId={SLOT.routes}
          layout={{ "line-cap": "round", "line-join": "round" }}
          paint={{ "line-color": rgba(p.next), "line-opacity": op, "line-width": ["get", "w"] }}
        />
      </Source>
      <Source id="evac-heads" type="geojson" data={d.heads}>
        <Layer id="evac-head" type="fill" beforeId={SLOT.routes} paint={{ "fill-color": rgba(p.next), "fill-opacity": op }} />
      </Source>
    </>
  )
}

/** ieșirile: cât durează să treacă toți cei trimiși acolo (oameni / capacitate) */
const SIDE: Record<string, "below" | "left" | "right"> = { G1: "below", G2: "below", CAMP: "left", SVE: "right" }

export function ExitMarkers() {
  const on = useSafety((s) => s.evac)
  const eg = useStore((s) => s.risk?.egress)
  if (!on || !eg) return null
  return Object.entries(eg.exits).map(([id, x]) => {
    const [lon, lat] = toLngLat(x.x, x.y)
    const side = SIDE[id] ?? "below"
    const bn = eg.bottleneck?.kind === "exit" && eg.bottleneck.id === id
    const tone = x.open ? (bn ? "warn" : clearTone(x.queue_s) === "crit" ? "warn" : "ink") : "crit"
    return (
      <Marker key={id} longitude={lon} latitude={lat} anchor="center" style={{ zIndex: 2, pointerEvents: "none" }}>
        <span className="relative grid size-[13px] place-items-center rounded-full bg-[var(--bp-magenta)] shadow-[0_0_0_5px_rgb(127_212_193/0.18),0_2px_8px_rgb(0_0_0/0.6)]">
          <span className="size-[5px] rounded-full bg-bp-bg" />
          <span
            className={cn(
              "glass-pill absolute flex flex-col px-2.5 py-1 leading-tight whitespace-nowrap",
              side === "below" && "top-full left-1/2 mt-2.5 -translate-x-1/2 items-center",
              side === "left" && "top-1/2 right-full mr-2.5 -translate-y-1/2 items-end",
              side === "right" && "top-1/2 left-full ml-2.5 -translate-y-1/2 items-start",
            )}
          >
            <span className="text-[11.5px] text-ink">
              {x.name}
              {x.assumed && <span className="text-ink-3"> · urgență</span>}
            </span>
            <span className={cn("text-[11px] tnum", tone === "crit" ? "text-crit" : tone === "warn" ? "text-warn" : "text-ink-2")}>
              {x.open ? `${minutes(x.queue_s)} · ${people(x.people)} · ${x.width} m` : "închisă"}
            </span>
          </span>
        </span>
      </Marker>
    )
  })
}

/** timpii pe ruta echipei: cea aleasă (cea mai rapidă) și cea scurtă prin mulțime, cât timp se așteaptă confirmarea */
export function RouteTags() {
  const graph = useStore((s) => s.graph)
  const teams = useStore((s) => s.teams)
  const incidents = useStore((s) => s.incidents)
  const focus = useStore((s) => s.focus)
  const active = activeIncident(incidents, focus)
  const tags = useMemo(() => {
    if (!graph || !active || active.status !== "alocat" || active.eta == null) return []
    const lines = routeLines(graph, teams, incidents, active)
    const naive = lines.find((l) => l.kind === "naive")
    const go = lines.find((l) => l.kind === "go")
    if (!naive || !go) return []
    return [
      { key: "go", at: along(go.pts, 0.5).at, text: mmss(active.eta), sub: "cel mai rapid" },
      { key: "naive", at: along(naive.pts, 0.45).at, text: mmss(active.naive_eta), sub: "scurt, prin mulțime" },
    ]
  }, [graph, teams, incidents, active])

  return tags.map((t) => {
    const [lon, lat] = toLngLat(t.at[0], t.at[1])
    return (
      <Marker key={t.key} longitude={lon} latitude={lat} anchor="center" style={{ zIndex: 3, pointerEvents: "none" }}>
        <span className={cn("glass-pill flex items-baseline gap-1.5 px-2.5 py-[3px] whitespace-nowrap", t.key === "naive" && "border-[rgb(229_83_75/0.35)]")}>
          <span className={cn("text-[12.5px] font-medium tnum", t.key === "naive" ? "text-crit" : "text-ink")}>{t.text}</span>
          <span className="text-[11px] text-ink-3">{t.sub}</span>
        </span>
      </Marker>
    )
  })
}
