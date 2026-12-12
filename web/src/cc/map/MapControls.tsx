// Controalele hărții, jos în stânga: straturi, zoom, recentrare, legendă.
import { ArrowsInIcon, MinusIcon, NavigationArrowIcon, PlusIcon, PolygonIcon, ThermometerSimpleIcon, UsersThreeIcon, VideoCameraIcon, type Icon } from "@phosphor-icons/react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { VENUE } from "./geo"
import { isFuture } from "./model"
import { LAYER_KEYS, useMapUi, type LayerKey } from "./mapStore"

const LAYERS: { key: LayerKey; label: string; icon: Icon }[] = [
  { key: "cams", label: "Camere", icon: VideoCameraIcon },
  { key: "teams", label: "Echipe", icon: UsersThreeIcon },
  { key: "crowd", label: "Mulțime", icon: ThermometerSimpleIcon },
  { key: "zones", label: "Zone", icon: PolygonIcon },
]

interface Props {
  onZoomIn: () => void
  onZoomOut: () => void
  onRecenter: () => void
}

export function MapControls({ onZoomIn, onZoomOut, onRecenter }: Props) {
  const layers = useMapUi((s) => s.layers)
  const setLayers = useMapUi((s) => s.setLayers)
  const satOk = useMapUi((s) => s.satOk)
  const mode = useStore((s) => s.mode)
  const future = useStore((s) => isFuture(s.view, s.fcStep, s.risk))
  const live = useStore((s) => s.mode === "live")
  const value = LAYER_KEYS.filter((k) => layers[k])

  return (
    <div className="absolute bottom-3 left-3 z-10 w-[296px] rounded-lg border border-edge bg-s1 text-[12px] shadow-[0_6px_20px_rgb(0_0_0/0.4)]">
      <ToggleGroup
        type="multiple"
        size="sm"
        spacing={1}
        value={value}
        onValueChange={(v) => setLayers(v as LayerKey[])}
        aria-label="Straturi afișate pe hartă"
        className="grid w-full grid-cols-4 p-1"
      >
        {LAYERS.map(({ key, label, icon: I }) => (
          <ToggleGroupItem
            key={key}
            value={key}
            aria-label={label}
            className="h-7 gap-1 rounded-md px-1.5 text-[12px] font-semibold text-ink-3 hover:bg-s2 hover:text-ink-2 data-[state=on]:bg-s3 data-[state=on]:text-ink"
          >
            <I weight={layers[key] ? "fill" : "regular"} className="size-3.5" aria-hidden />
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-1 border-t border-edge px-2.5 py-2 text-[11px] text-ink-2" aria-label="Legendă">
        {future ? (
          <Key swatch={<Area className="border-next bg-next/30" />} text="Risc prognozat" />
        ) : (
          <>
            <Key swatch={<Area className="border-warn bg-warn/25" />} text="Risc ridicat" />
            <Key swatch={<Area className="border-crit bg-crit/30" />} text="Critic" />
          </>
        )}
        <Key swatch={<Chip className="border-go bg-bp-bg" />} text="Echipă liberă" />
        <Key swatch={<Chip className="border-go bg-go" />} text="Echipă în misiune" />
        <Key swatch={<span className="h-0 w-3.5 border-t-2 border-dashed border-go" />} text="Ruta echipei" />
        <Key swatch={<VideoCameraIcon weight="fill" className="size-3 text-ink" />} text="Cameră și unghi" />
        {live && <Key swatch={<Area className="border-dotted border-ink-3 bg-transparent" />} text="Zonă fără date" />}
      </ul>

      <div className="flex items-center gap-1 border-t border-edge p-1">
        <Ctl label="Micșorează" onClick={onZoomOut}>
          <MinusIcon weight="bold" />
        </Ctl>
        <Ctl label="Mărește" onClick={onZoomIn}>
          <PlusIcon weight="bold" />
        </Ctl>
        <Button size="sm" variant="ghost" onClick={onRecenter} className="h-7 gap-1.5 rounded-md px-2 text-[12px] font-semibold text-ink-2 hover:text-ink">
          <ArrowsInIcon weight="bold" />
          Recentrează
        </Button>
        <span className="ml-auto flex items-center gap-1 pr-1.5 text-[11px] font-semibold text-ink-3" title="Nordul hărții">
          <NavigationArrowIcon weight="fill" className="size-3" style={{ transform: `rotate(${45 - VENUE.bearing}deg)` }} aria-hidden />N
        </span>
      </div>

      <p className="border-t border-edge px-2.5 py-1.5 text-[11px] leading-snug text-ink-3">
        Amplasare orientativă{mode === "demo" ? " · date simulate" : ""}
        {satOk === false && <span className="block">Fără imagini satelitare: lipsește internetul</span>}
      </p>
    </div>
  )
}

function Ctl({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button size="icon-sm" variant="ghost" onClick={onClick} aria-label={label} className="size-7 rounded-md text-ink-2 hover:text-ink">
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  )
}

function Key({ swatch, text }: { swatch: ReactNode; text: string }) {
  return (
    <li className="flex items-center gap-2">
      <span className="grid w-3.5 shrink-0 place-items-center">{swatch}</span>
      {text}
    </li>
  )
}

const Area = ({ className }: { className: string }) => <span className={cn("size-2.5 rounded-[3px] border", className)} />
const Chip = ({ className }: { className: string }) => <span className={cn("size-2.5 rounded-[3px] border-[1.5px]", className)} />
