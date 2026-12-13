// Fereastra de sticlă de pe hartă (ca „Occupancy” din referință): lângă echipa trimisă la incidentul urmărit,
// sau lângă echipa / camera aleasă cu clic. Se mută odată cu ținta și trece pe partea cealaltă lângă coloana dreaptă.
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import { Marker, useMap } from "react-map-gl/maplibre"
import { AnimatePresence, motion } from "motion/react"
import NumberFlow from "@number-flow/react"
import { ArrowUpRightIcon, PhoneIcon, XIcon } from "@phosphor-icons/react"
import GlassCard from "@/components/ui/glass-card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { LiveImg } from "@/cc/LiveImg"
import { MAP_PADDING } from "@/cc/layout"
import { useUI } from "@/cc/ui"
import { useStore } from "@/lib/store"
import { mmss, nf } from "@/lib/format"
import { cn } from "@/lib/utils"
import { camGeometry, toLngLat } from "./geo"
import { activeIncident, camKeyOf, parseCamKey, teamProgress } from "./model"
import { useMapUi } from "./mapStore"
import { TEAM_ICON, TEAM_ROLE, TEAM_STATUS, useGlide, Z } from "./markers"

const W = 256
/** distanța dintre țintă și fereastră */
const GAP_X = 30
/** prag de densitate (pers/m²) față de care arătăm procentul camerei */
const DENS_CRIT = 4

/** telefon (sub 768 px): harta e mică, iar cardul alertei de sub ea arată deja echipa și ETA */
const PHONE = "(max-width: 767.98px)"
const onPhoneChange = (f: () => void) => {
  const mq = matchMedia(PHONE)
  mq.addEventListener("change", f)
  return () => mq.removeEventListener("change", f)
}
const isPhone = () => matchMedia(PHONE).matches
const usePhone = () => useSyncExternalStore(onPhoneChange, isPhone, () => false)

/** ținta ferestrei: alegerea operatorului, altfel echipa trimisă la incidentul urmărit (pe telefon doar la atingere) */
function useTarget(): { kind: "team" | "cam"; id: string } | null {
  const pick = useMapUi((s) => s.pick)
  const quiet = useMapUi((s) => s.quiet)
  const phone = usePhone()
  const sent = useStore((s) => activeIncident(s.incidents, s.focus)?.team ?? null)
  const teamOk = useStore((s) => (pick?.kind === "team" ? !!s.teams[pick.id] : true))
  const camOk = useStore((s) => (pick?.kind === "cam" ? !!s.cams[pick.id] : true))
  if (pick && teamOk && camOk) return pick
  if (sent && !quiet && !phone) return { kind: "team", id: sent }
  return null
}

export function MapPopup() {
  const target = useTarget()
  const key = target ? `${target.kind}:${target.id}` : ""
  return (
    <AnimatePresence>
      {target?.kind === "team" && <TeamPopup key={key} id={target.id} />}
      {target?.kind === "cam" && <CamPopup key={key} id={target.id} />}
    </AnimatePresence>
  )
}

/**
 * Unde stă fereastra față de țintă: în dreapta ei, sau în stânga dacă ar intra sub coloana dreaptă;
 * pe verticală rămâne în zona liberă dintre titlu și cardul de jos. Cu `away` (incidentul spre care merge
 * echipa), fereastra trece de partea cealaltă, ca să nu acopere ruta.
 */
function usePlace(lon: number, lat: number, h: number, away?: [number, number]) {
  const { current: map } = useMap()
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const m = map?.getMap()
    if (!m) return
    const on = () => setTick((t) => t + 1)
    m.on("move", on)
    return () => {
      m.off("move", on)
    }
  }, [map])
  void tick
  const m = map?.getMap()
  if (!m) return { side: "right" as const, dx: GAP_X, dy: -h / 2 }
  const p = m.project([lon, lat])
  const el = m.getContainer()
  const maxL = el.clientWidth - MAP_PADDING.right - W
  const fitsRight = p.x + GAP_X + W <= el.clientWidth - MAP_PADDING.right
  const fitsLeft = p.x - GAP_X - W >= MAP_PADDING.left
  const q = away ? m.project(away) : null
  const side = q && q.x > p.x && fitsLeft ? ("left" as const) : fitsRight ? ("right" as const) : ("left" as const)
  // ținta poate fi sub o coloană: fereastra rămâne totuși în zona liberă
  const left = Math.max(MAP_PADDING.left, Math.min(side === "right" ? p.x + GAP_X : p.x - GAP_X - W, maxL))
  // dacă tot ajunge de partea incidentului (nu încape în cealaltă), o mutăm deasupra sau sub ruta care pleacă
  const same = q && (side === "left" ? q.x < p.x : q.x > p.x)
  const want = same && q ? (q.y < p.y ? p.y + 24 : p.y - h - 24) : p.y - h / 2
  const top = Math.max(MAP_PADDING.top - 16, Math.min(want, el.clientHeight - MAP_PADDING.bottom - 52 - h))
  return { side, dx: Math.round(left - p.x), dy: Math.round(top - p.y) }
}


function Shell({ lon, lat, away, children }: { lon: number; lat: number; away?: [number, number]; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [h, setH] = useState(236)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setH(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const { side, dx, dy } = usePlace(lon, lat, h, away)
  return (
    <Marker longitude={lon} latitude={lat} anchor="top-left" offset={[dx, dy]} style={{ zIndex: Z.card }}>
      <motion.div
        ref={box}
        initial={{ opacity: 0, x: side === "right" ? -6 : 6 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: side === "right" ? -6 : 6, transition: { duration: 0.12 } }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        style={{ width: W }}
        onClick={(e) => e.stopPropagation()}
      >
        <GlassCard tint="rgb(92 92 98 / 0.9)" radius={22} rimWidth={6} refraction={12} contentClassName="p-3.5" interactive={false}>
          {children}
        </GlassCard>
      </motion.div>
    </Marker>
  )
}

function Head({ title, sub, action }: { title: string; sub: ReactNode; action: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] leading-tight text-ink">{title}</div>
        <div className="mt-1 truncate text-[12.5px] text-ink-2 tnum">{sub}</div>
      </div>
      {action}
    </div>
  )
}

function Round({ label, onClick, href, children, className }: { label: string; onClick?: () => void; href?: string; children: ReactNode; className?: string }) {
  const cls = cn(
    "grid size-8 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-ink transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-ink",
    className
  )
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className={cls}>
        {children}
      </a>
    )
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className={cls}>
      {children}
    </button>
  )
}

/** cifra mare light și bara de progres chihlimbar */
function Figure({ value, unit, frac, tone = "warn" }: { value: number; unit: string; frac: number; tone?: "warn" | "crit" }) {
  return (
    <>
      <div className="mt-3 flex items-baseline gap-1 leading-none">
        <span className="text-[38px] font-light tracking-[-0.02em] tnum">
          <NumberFlow value={value} />
        </span>
        <span className="text-[20px] font-light text-ink-2">{unit}</span>
      </div>
      <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-white/15" role="presentation">
        <motion.div
          className={cn("h-full rounded-full", tone === "crit" ? "bg-crit" : "bg-warn")}
          initial={false}
          animate={{ width: `${Math.round(Math.max(0, Math.min(1, frac)) * 100)}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </>
  )
}

function TeamPopup({ id }: { id: string }) {
  const t = useStore((s) => s.teams[id])
  const inc = useStore((s) => (s.teams[id]?.incident ? s.incidents[s.teams[id].incident as string] : undefined))
  const nodeName = useStore((s) => s.graph?.nodes[s.teams[id]?.node ?? ""]?.name ?? null)
  const done = useStore((s) => Object.values(s.incidents).filter((i) => i.team === id || i.team_was === id).length)
  const picked = useMapUi((s) => s.pick?.kind === "team")
  const [x, y] = useGlide(t?.x ?? 0, t?.y ?? 0)
  if (!t) return null
  const [lon, lat] = toLngLat(x, y)
  const I = TEAM_ICON[t.type]
  const { left, frac } = teamProgress(inc, t)
  const role = `${TEAM_ROLE[t.type]} ${t.id}`
  const fly = () => useMapUi.getState().ctl?.flyTo(inc?.x ?? t.x, inc?.y ?? t.y)
  const close = () => useMapUi.getState().setPick(null)

  const sub = inc
    ? t.status === "la fața locului"
      ? `Ajunsă · ${inc.zone_name}`
      : `Spre ${inc.zone_name}${left != null ? ` · ${Math.max(1, Math.round(left / 60))} min` : ""}`
    : t.status === "repoziționare"
      ? "Se mută pe o poziție nouă"
      : `Lângă ${nodeName ?? "post"}`

  const status = inc
    ? t.status === "alocat"
      ? "Așteaptă confirmarea pe telefon"
      : t.status === "în drum"
        ? `În drum · ETA ${mmss(left)}`
        : TEAM_STATUS[t.status]
    : TEAM_STATUS[t.status]

  return (
    <Shell lon={lon} lat={lat} away={inc && t.status !== "la fața locului" ? toLngLat(inc.x, inc.y) : undefined}>
      <Head
        title={inc ? "Drum spre incident" : role}
        sub={sub}
        action={
          picked ? (
            <Round label="Închide" onClick={close}>
              <XIcon className="size-3.5" />
            </Round>
          ) : (
            <Round label="Arată pe hartă" onClick={fly}>
              <ArrowUpRightIcon className="size-3.5" />
            </Round>
          )
        }
      />
      {inc ? (
        // cifra mare: minutele până la incident; bara: cât din drum a parcurs
        t.status === "la fața locului" ? (
          <Figure value={100} unit="%" frac={1} />
        ) : left != null ? (
          <Figure value={Math.max(1, Math.ceil(left / 60))} unit="min" frac={frac} />
        ) : (
          <Figure value={Math.round(frac * 100)} unit="%" frac={frac} />
        )
      ) : (
        <div className="mt-3 flex items-baseline gap-2 leading-none">
          <span className="text-[38px] font-light tracking-[-0.02em] tnum">
            <NumberFlow value={done} />
          </span>
          <span className="text-[13px] text-ink-2">{done === 1 ? "intervenție în seara asta" : "intervenții în seara asta"}</span>
        </div>
      )}
      <div className="mt-3 flex items-center gap-2.5 border-t border-white/10 pt-3">
        <Avatar className="size-8 after:border-white/20">
          <AvatarFallback className="bg-white/15 text-ink">
            <I weight="fill" className="size-4" aria-hidden />
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] text-ink">{role}</div>
          <div className="truncate text-[12px] text-ink-2 tnum">{status}</div>
        </div>
        <Round label={`Telefonul echipei ${t.id}`} href={`/echipa/${t.id}`} className="size-8">
          <PhoneIcon className="size-4" />
        </Round>
      </div>
    </Shell>
  )
}

function CamPopup({ id }: { id: string }) {
  const graph = useStore((s) => s.graph)
  const camKey = useStore((s) => camKeyOf(s.cams))
  const cam = useStore((s) => s.cams[id])
  const zoneName = useStore((s) => s.graph?.zones[s.cams[id]?.zone ?? ""]?.name ?? "")
  if (!graph || !cam) return null
  const at = camGeometry(graph, parseCamKey(camKey))[id]?.m
  if (!at) return null
  const [lon, lat] = toLngLat(at[0], at[1])
  const live = cam.status === "live"
  const dens = cam.density ?? null
  const frac = dens != null ? dens / DENS_CRIT : 0
  const n = cam.count || cam.persons || 0
  const label = id.toUpperCase()
  return (
    <Shell lon={lon} lat={lat}>
      <Head
        title="Densitate"
        sub={`${zoneName} · ${label}`}
        action={
          <Round label={`Deschide ${label} pe tot ecranul`} onClick={() => useUI.getState().setCctv(id)}>
            <ArrowUpRightIcon className="size-3.5" />
          </Round>
        }
      />
      {dens != null ? (
        <Figure value={Math.round(frac * 100)} unit="%" frac={frac} tone={frac >= 1 ? "crit" : "warn"} />
      ) : (
        <div className="mt-4 text-[13px] text-ink-2">{live ? "Densitatea se calculează…" : "Fără semnal"}</div>
      )}
      <div className="mt-3 flex items-center gap-2.5 border-t border-white/10 pt-3">
        <span className="relative size-8 shrink-0 overflow-hidden rounded-full border border-white/20 bg-s2">
          {live && <LiveImg id={id} alt={`Imagine live ${label}`} className="size-full object-cover grayscale" />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] text-ink">
            {label} · {live ? "Live" : "Fără semnal"}
          </div>
          <div className="truncate text-[12px] text-ink-2 tnum">
            {dens != null ? `${nf(dens)} pers/m² · ` : ""}
            {n} în cadru
          </div>
        </div>
        <Round label="Închide" onClick={() => useMapUi.getState().setPick(null)} className="size-8">
          <XIcon className="size-4" />
        </Round>
      </div>
    </Shell>
  )
}
