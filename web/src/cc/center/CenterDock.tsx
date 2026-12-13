// Zona centrală de jos, ca în referință: butoanele rotunde ale hărții și straturile, bara-legendă de sticlă
// și cardul „Prognoză pe zone”. Containerul lasă clicurile să treacă spre hartă; doar cardurile le prind.
import type { ReactNode } from "react"
import {
  CrosshairSimpleIcon,
  MinusIcon,
  NavigationArrowIcon,
  PlusIcon,
} from "@phosphor-icons/react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { DOCK_H, GAP, RAIL_L, RAIL_R, useTier } from "@/cc/layout"
import { useStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { isFuture } from "@/cc/map/model"
import { LAYER_KEYS, useMapUi, type LayerKey } from "@/cc/map/mapStore"
import { GLASS_DOT } from "@/cc/map/markers"
import { ZoneCard } from "./ZoneCard"

const LEGEND_H = 40

export function CenterDock() {
  const compact = useTier() === "compact"
  if (compact) {
    // sub hartă, în coloana de carduri; zoom-ul se face cu degetele, deci fără butoanele rotunde
    return (
      <div className="flex min-w-0 flex-col gap-2">
        <Legend />
        <ZoneCard />
      </div>
    )
  }
  return (
    <div
      className="pointer-events-none absolute z-10 flex flex-col gap-2"
      style={{ left: GAP + RAIL_L + GAP, right: GAP + RAIL_R + GAP, bottom: GAP, height: DOCK_H }}
    >
      <MapButtons />
      <Legend />
      <ZoneCard />
    </div>
  )
}

// ---------- butoanele hărții: zoom, recentrare și vederea (relief sau de sus) ----------
function MapButtons() {
  const ctl = useMapUi((s) => s.ctl)
  const satOk = useMapUi((s) => s.satOk)
  const view3d = useMapUi((s) => s.view3d)
  const bearing = useMapUi((s) => s.bearing)
  const demo = useStore((s) => s.mode === "demo")
  return (
    <div className="absolute bottom-full left-0 right-0 mb-3 flex items-end gap-2">
      <Round label="Mărește" onClick={() => ctl?.zoomIn()}>
        <PlusIcon className="size-4" />
      </Round>
      <Round label="Recentrează pe festival" onClick={() => ctl?.recenter()}>
        <CrosshairSimpleIcon className="size-4" />
      </Round>
      <Round label="Micșorează" onClick={() => ctl?.zoomOut()}>
        <MinusIcon className="size-4" />
      </Round>
      <Round label={view3d ? "Vedere de sus" : "Vedere în relief"} onClick={() => useMapUi.getState().setView3d(!view3d)}>
        <span className="text-[11.5px] font-semibold tracking-[0.02em] tnum">{view3d ? "2D" : "3D"}</span>
      </Round>
      {/* sursa imaginilor, discret, în colțul hărții */}
      <span className="fs-halo ml-auto flex min-w-0 items-center gap-1.5 text-[11px] text-ink-3">
        <NavigationArrowIcon weight="fill" className="size-3 shrink-0" style={{ transform: `rotate(${45 - bearing}deg)` }} aria-label="Nordul" />
        <span className="truncate">
          Amplasare orientativă{demo ? " · date simulate" : ""}
          {satOk === false ? " · fără imagini satelitare" : " · Esri, Maxar"}
        </span>
      </span>
    </div>
  )
}

function Round({ label, onClick, pressed, children }: { label: string; onClick: () => void; pressed?: boolean; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={onClick}
          aria-label={label}
          aria-pressed={pressed}
          className={cn(
            "pointer-events-auto grid size-9 shrink-0 place-items-center rounded-full text-ink transition-colors hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
            GLASS_DOT,
            pressed === false && "text-ink-3",
            pressed && "pill-on"
          )}
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  )
}

// ---------- legenda: o bară-pastilă de sticlă pe toată lățimea; cheile cu strat îl și ascund ----------
function Legend() {
  const future = useStore((s) => isFuture(s.view, s.fcStep, s.risk))
  const live = useStore((s) => s.mode === "live")
  const layers = useMapUi((s) => s.layers)
  const setLayers = useMapUi((s) => s.setLayers)
  const flip = (key: LayerKey) => setLayers(LAYER_KEYS.filter((k) => (k === key ? !layers[key] : layers[k])))
  return (
    <ul
      aria-label="Legenda hărții"
      className="glass-pill pointer-events-auto flex shrink-0 items-center justify-between gap-x-2 overflow-hidden px-3 text-[12px] whitespace-nowrap text-ink max-[1099px]:overflow-x-auto max-[1099px]:[scrollbar-width:none]"
      style={{ height: LEGEND_H }}
    >
      <Key swatch={<span className="h-[2.5px] w-5 rounded-full bg-ink" />}>Traseu echipă</Key>
      <Key swatch={<span className="h-0 w-5 border-t-2 border-dashed border-crit" />}>Prin mulțime</Key>
      <Key layer="teams" on={layers.teams} flip={flip} swatch={<span className={cn("size-3.5 rounded-full", GLASS_DOT)} />}>
        Echipe
      </Key>
      <Key
        layer="cams"
        on={layers.cams}
        flip={flip}
        swatch={
          <span className="grid size-3 place-items-center rounded-full bg-white/15 ring-1 ring-white/45">
            <span className="size-1.5 rounded-full bg-ink" />
          </span>
        }
      >
        Camere
      </Key>
      <Key layer="crowd" on={layers.crowd} flip={flip} swatch={<span className="h-2.5 w-5 rounded-full bg-[radial-gradient(closest-side,rgb(229_83_75/0.85),rgb(224_167_67/0.4)_60%,transparent)]" />}>
        Mulțime
      </Key>
      <Key
        layer="zones"
        on={layers.zones}
        flip={flip}
        swatch={
          future ? (
            <Glow className="border-next shadow-[0_0_8px_rgb(127_212_193/0.6)]" />
          ) : (
            <span className="flex gap-0.5">
              <Glow className="size-2.5 border-warn shadow-[0_0_6px_rgb(224_167_67/0.6)]" />
              <Glow className="size-2.5 border-crit shadow-[0_0_6px_rgb(229_83_75/0.6)]" />
            </span>
          )
        }
      >
        {future ? "Risc prognozat" : "Risc"}
      </Key>
      {live && <Key swatch={<span className="size-3 rounded-[3px] border border-dotted border-ink-3" />}>Fără date</Key>}
    </ul>
  )
}

function Key({ swatch, children, layer, on, flip }: { swatch: ReactNode; children: ReactNode; layer?: LayerKey; on?: boolean; flip?: (k: LayerKey) => void }) {
  const body = (
    <>
      <span className="grid w-5 place-items-center" aria-hidden>
        {swatch}
      </span>
      {children}
    </>
  )
  if (!layer || !flip) return <li className="flex shrink-0 items-center gap-1.5 px-1.5">{body}</li>
  return (
    <li className="shrink-0">
      <button
        type="button"
        aria-pressed={on}
        title={on ? "Ascunde de pe hartă" : "Arată pe hartă"}
        onClick={() => flip(layer)}
        className={cn(
          "flex h-7 items-center gap-1.5 rounded-full px-1.5 transition-[color,opacity] hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-ink",
          !on && "text-ink-3 opacity-60 line-through decoration-ink-3/60"
        )}
      >
        {body}
      </button>
    </li>
  )
}

const Glow = ({ className }: { className: string }) => <span className={cn("size-3 rounded-[3px] border", className)} />
