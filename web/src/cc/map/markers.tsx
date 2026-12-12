// Markerele HTML de pe hartă: echipe, camere, incidente și etichete. HTML (nu simboluri MapLibre) ca să
// folosim fontul interfeței și să meargă fără server de glife, deci și fără internet.
import { memo, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { Marker } from "react-map-gl/maplibre"
import { useReducedMotion } from "motion/react"
import { useShallow } from "zustand/react/shallow"
import { FirstAidKitIcon, FirstAidIcon, IdentificationBadgeIcon, ShieldIcon, UsersIcon, VideoCameraIcon, type Icon } from "@phosphor-icons/react"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { LiveImg } from "@/cc/LiveImg"
import { useStore } from "@/lib/store"
import { ago, nf, TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import { useNow } from "@/lib/hooks"
import { cn } from "@/lib/utils"
import type { Pt, TeamStatus, TeamType } from "@/lib/types"
import { bbox, camGeometry, centroid, toLngLat } from "./geo"
import { activeIncident, alertCams, camKeyOf, isFuture, isOpen, parseCamKey, zoneRisk } from "./model"
import { useMapUi } from "./mapStore"

// ordinea pe verticală: etichete < camere < echipe < incidente
const Z = { label: 1, cam: 2, team: 3, inc: 4 }

const TEAM_ICON: Record<TeamType, Icon> = { medic: FirstAidKitIcon, sec: ShieldIcon, steward: IdentificationBadgeIcon }
const TEAM_ROLE: Record<TeamType, string> = { medic: "Medic", sec: "Securitate", steward: "Steward" }
const TEAM_STATUS: Record<TeamStatus, string> = {
  liber: "Liber",
  alocat: "Așteaptă confirmarea",
  "în drum": "În drum",
  "la fața locului": "Ajuns",
  repoziționare: "Se mută",
}

/** poziția afișată se apropie liniar de cea primită (serverul trimite la 250 ms), ca mișcarea să fie continuă */
function useGlide(x: number, y: number, ms = 280): Pt {
  const reduce = useReducedMotion()
  const [pos, setPos] = useState<Pt>([x, y])
  const cur = useRef<Pt>([x, y])
  useEffect(() => {
    const from = cur.current
    const jump = reduce || Math.hypot(x - from[0], y - from[1]) > 120
    const t0 = performance.now()
    let raf = 0
    const step = (t: number) => {
      const k = jump ? 1 : Math.min(1, (t - t0) / ms)
      const p: Pt = [from[0] + (x - from[0]) * k, from[1] + (y - from[1]) * k]
      cur.current = p
      setPos(p)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [x, y, ms, reduce])
  return pos
}

// ---------- echipe ----------
export function TeamMarkers() {
  const ids = useStore(useShallow((s) => Object.keys(s.teams).sort()))
  const on = useMapUi((s) => s.layers.teams)
  if (!on) return null
  return ids.map((id) => <TeamMarker key={id} id={id} />)
}

const TeamMarker = memo(function TeamMarker({ id }: { id: string }) {
  const t = useStore((s) => s.teams[id])
  const hl = useStore((s) => activeIncident(s.incidents, s.focus)?.team === id)
  const [x, y] = useGlide(t?.x ?? 0, t?.y ?? 0)
  if (!t) return null
  const [lon, lat] = toLngLat(x, y)
  const I = TEAM_ICON[t.type] ?? ShieldIcon
  const busy = t.status !== "liber"
  return (
    <Marker longitude={lon} latitude={lat} anchor="center" style={{ zIndex: hl ? Z.inc : Z.team }}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            role="img"
            aria-label={`${t.name}: ${TEAM_STATUS[t.status]}`}
            className={cn(
              "relative grid size-[22px] place-items-center rounded-[6px] border-[1.5px] transition-colors duration-200",
              busy ? "border-go bg-go text-[#04140a]" : "border-go bg-bp-bg text-go",
              hl && "outline-2 outline-offset-2 outline-ink"
            )}
          >
            <I weight="fill" className="size-3.5" aria-hidden />
            <span className="fs-halo pointer-events-none absolute top-1/2 left-full ml-1 -translate-y-1/2 text-[11px] font-semibold tracking-[0.02em] text-ink tnum">
              {t.id}
            </span>
          </span>
        </TooltipTrigger>
        <TooltipContent side="top">
          {TEAM_ROLE[t.type]} {t.id} · {TEAM_STATUS[t.status]}
        </TooltipContent>
      </Tooltip>
    </Marker>
  )
})

// ---------- camere ----------
export function CamMarkers() {
  const graph = useStore((s) => s.graph)
  const camKey = useStore((s) => camKeyOf(s.cams))
  const on = useMapUi((s) => s.layers.cams)
  const pos = useMemo(() => (graph && camKey ? camGeometry(graph, parseCamKey(camKey)) : {}), [graph, camKey])
  if (!on) return null
  return Object.entries(pos).map(([id, g]) => <CamMarker key={id} id={id} at={g.m} />)
}

const CamMarker = memo(function CamMarker({ id, at }: { id: string; at: Pt }) {
  const zoneName = useStore((s) => s.graph?.zones[s.cams[id]?.zone ?? ""]?.name ?? "")
  const live = useStore((s) => s.cams[id]?.status === "live")
  const open = useStore((s) => s.camFocus === id)
  const now = useNow(2000)
  const alert = useStore((s) => alertCams(s.incidents, activeIncident(s.incidents, s.focus), now).has(id))
  const [lon, lat] = toLngLat(at[0], at[1])
  const label = id.toUpperCase()
  return (
    <Marker longitude={lon} latitude={lat} anchor="center" style={{ zIndex: Z.cam }}>
      <HoverCard openDelay={120} closeDelay={80}>
        <HoverCardTrigger asChild>
          <button
            type="button"
            onClick={() => useStore.getState().setCamFocus(open ? null : id)}
            aria-label={`Camera ${label}, ${zoneName}`}
            aria-pressed={open}
            className={cn(
              "relative grid size-[22px] place-items-center rounded-[6px] border bg-bp-bg transition-colors duration-150",
              alert ? "border-crit text-crit" : live ? "border-ink/60 text-ink hover:border-ink" : "border-edge-2 text-ink-3",
              open && "outline-2 outline-offset-2 outline-ink"
            )}
          >
            <VideoCameraIcon weight="fill" className="size-3.5" aria-hidden />
            <span
              className={cn(
                "absolute -top-[3px] -right-[3px] size-[7px] rounded-full ring-[1.5px] ring-bp-bg",
                alert ? "bg-crit" : live ? "bg-go" : "bg-ink-3"
              )}
            />
            <span className="fs-halo pointer-events-none absolute top-1/2 left-full ml-1 -translate-y-1/2 text-[10.5px] font-semibold tracking-[0.02em] text-ink-2 tnum">
              {label}
            </span>
          </button>
        </HoverCardTrigger>
        <HoverCardContent side="top" sideOffset={10} className="w-64 overflow-hidden rounded-lg bg-s1 p-0 ring-edge-2">
          <CamPreview id={id} zoneName={zoneName} live={live} alert={alert} />
        </HoverCardContent>
      </HoverCard>
    </Marker>
  )
})

function CamPreview({ id, zoneName, live, alert }: { id: string; zoneName: string; live: boolean; alert: boolean }) {
  const n = useStore((s) => s.cams[id]?.count || s.cams[id]?.persons || 0)
  const status = useStore((s) => s.cams[id]?.status)
  const label = id.toUpperCase()
  return (
    <>
      <div className="relative aspect-video bg-s2">
        {live ? (
          <LiveImg id={id} alt={`Imagine live ${label}, ${zoneName}`} className="size-full object-cover" />
        ) : (
          <div className="grid size-full place-items-center text-[12px] text-ink-3">{status === "pauză" ? "Pauză" : "Fără semnal"}</div>
        )}
      </div>
      <div className="flex items-center gap-2 border-t border-edge px-2.5 py-2 text-[12px]">
        <span className={cn("size-1.5 shrink-0 rounded-full", alert ? "bg-crit" : live ? "bg-go" : "bg-ink-3")} />
        <span className="font-semibold tnum">{label}</span>
        <span className="min-w-0 truncate text-ink-2">{zoneName}</span>
        {live && (
          <span className="ml-auto flex shrink-0 items-center gap-1 text-ink-2 tnum" title="Persoane în cadru">
            <UsersIcon weight="bold" className="size-3.5" aria-hidden />
            {n}
          </span>
        )}
      </div>
      <div className="border-t border-edge px-2.5 py-1.5 text-[11px] text-ink-3">Clic pentru detaliile camerei</div>
    </>
  )
}

// ---------- incidente ----------
export function IncidentMarkers() {
  const ids = useStore(
    useShallow((s) =>
      Object.values(s.incidents)
        .filter(isOpen)
        .sort((a, b) => a.ts - b.ts)
        .map((i) => i.id)
    )
  )
  return ids.map((id) => <IncidentMarker key={id} id={id} />)
}

const IncidentMarker = memo(function IncidentMarker({ id }: { id: string }) {
  const i = useStore((s) => s.incidents[id])
  const activeId = useStore((s) => activeIncident(s.incidents, s.focus)?.id ?? null)
  useNow(1000)
  if (!i) return null
  const [lon, lat] = toLngLat(i.x, i.y)
  const crit = TYPE_TONE[i.type] === "crit"
  const active = activeId === id
  return (
    <Marker longitude={lon} latitude={lat} anchor="center" style={{ zIndex: Z.inc + (active ? 1 : 0) }}>
      <button
        type="button"
        onClick={() => {
          const s = useStore.getState()
          s.setCamFocus(null)
          s.setFocus(id)
        }}
        aria-label={`Incident ${TYPE_LABEL[i.type]}, ${i.zone_name}`}
        className={cn("group relative grid size-7 place-items-center transition-opacity duration-200", crit ? "text-crit" : "text-warn", !active && activeId && "opacity-60 hover:opacity-100")}
      >
        <span className="fs-ping absolute inset-1 rounded-full border-2 border-current" aria-hidden />
        <span className={cn("relative rounded-full bg-current ring-2 ring-bp-bg", active ? "size-3.5" : "size-3")} />
        <span
          className={cn(
            "pointer-events-none absolute bottom-full left-1/2 mb-0.5 flex -translate-x-1/2 items-center gap-1.5 rounded-md border bg-bp-bg px-1.5 py-0.5 text-[11px] font-semibold tracking-[0.02em] whitespace-nowrap",
            crit ? "border-crit/60" : "border-warn/60"
          )}
        >
          {TYPE_LABEL[i.type]}
          <span className="font-medium text-ink-3 tnum">{ago(i.ts)}</span>
        </span>
      </button>
    </Marker>
  )
})

// ---------- etichete: zone, scene, porți, puncte medicale ----------
const title = (s: string) => s.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())

export function SiteLabels() {
  const graph = useStore((s) => s.graph)
  const zonesOn = useMapUi((s) => s.layers.zones)
  const items = useMemo(() => {
    if (!graph) return { zones: [], stages: [], gates: [], med: [] }
    return {
      zones: Object.entries(graph.zones).map(([id, z]) => {
        const [cx, cy] = centroid(z.poly)
        const b = bbox(z.poly)
        // ca pe schema veche: numele sus în zonă; campingul e înalt, deci aproape de centru
        const at: Pt = z.type === "camping" ? [cx, cy - 44] : [cx, b.y0 + 12]
        return { id, name: z.name, at }
      }),
      stages: graph.stages.map((s) => {
        const [x, y, w, h] = s.rect
        return { name: title(s.name), at: [x + w / 2, y + h / 2] as Pt, tall: h > w }
      }),
      gates: (["G1", "G2"] as const).filter((n) => graph.nodes[n]).map((n) => ({ id: n, name: graph.nodes[n].name, at: [graph.nodes[n].x, graph.nodes[n].y + 16] as Pt })),
      med: (["PM1", "PM2"] as const).filter((n) => graph.nodes[n]).map((n) => ({ id: n, name: graph.nodes[n].name, at: [graph.nodes[n].x, graph.nodes[n].y] as Pt })),
    }
  }, [graph])

  return (
    <>
      {zonesOn && items.zones.map((z) => <ZoneLabel key={z.id} id={z.id} name={z.name} at={z.at} />)}
      {items.stages.map((s) => (
        <Label key={s.name} at={s.at}>
          <span className={cn("block text-[11px] font-semibold tracking-[0.02em] whitespace-nowrap text-ink", s.tall && "rotate-90")}>{s.name}</span>
        </Label>
      ))}
      {items.gates.map((g) => (
        <Label key={g.id} at={g.at}>
          <span className="fs-halo block text-[10.5px] font-semibold tracking-[0.02em] whitespace-nowrap text-ink-3">{g.name}</span>
        </Label>
      ))}
      {items.med.map((m) => (
        <Label key={m.id} at={m.at}>
          <span title={m.name} className="grid size-4 place-items-center rounded-[4px] border border-ink/50 bg-bp-bg text-ink-2">
            <FirstAidIcon weight="bold" className="size-2.5" aria-hidden />
          </span>
        </Label>
      ))}
    </>
  )
}

function Label({ at, children }: { at: Pt; children: ReactNode }) {
  const [lon, lat] = toLngLat(at[0], at[1])
  return (
    <Marker longitude={lon} latitude={lat} anchor="center" style={{ zIndex: Z.label, pointerEvents: "none" }}>
      {children}
    </Marker>
  )
}

function ZoneLabel({ id, name, at }: { id: string; name: string; at: Pt }) {
  // riscul zonei: acum sau, în prognoză, la pasul ales; în Live, zonele fără cameră sunt „fără date”
  const fut = useStore((s) => isFuture(s.view, s.fcStep, s.risk))
  const lv = useStore((s) => zoneRisk(s.risk, id, fut, s.fcStep).lv)
  const val = useStore((s) => zoneRisk(s.risk, id, fut, s.fcStep).val)
  const people = useStore((s) => (s.mode === "live" ? (s.risk?.zones[id]?.people ?? null) : null))
  const live = useStore((s) => s.mode === "live")
  const sub =
    lv == null
      ? live
        ? "fără date"
        : null
      : live
        ? people != null && lv >= 1
          ? `${nf(people)} persoane`
          : null
        : lv >= 2 && val != null
          ? `${nf(val)} cazuri / 15 min`
          : null
  return (
    <Label at={at}>
      <span className="fs-halo flex flex-col items-center leading-tight whitespace-nowrap">
        <span className={cn("text-[11px] font-semibold tracking-[0.02em]", lv != null && lv >= 2 ? "text-ink" : "text-ink-2")}>{name}</span>
        {sub && (
          <span
            className={cn(
              "text-[10.5px] font-semibold tnum",
              lv == null ? "text-ink-3" : fut ? "text-next" : lv >= 3 ? "text-crit" : lv >= 1 ? "text-warn" : "text-ink-2"
            )}
          >
            {sub}
          </span>
        )}
      </span>
    </Label>
  )
}
