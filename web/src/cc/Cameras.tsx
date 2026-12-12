import { useState } from "react"
import { SlidersHorizontal, VideoOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { post, useStore } from "@/lib/store"
import { now, TYPE_LABEL } from "@/lib/format"
import { useNow } from "@/lib/hooks"

const DIRS: [string, string][] = [
  ["right", "→ Dreapta"],
  ["left", "← Stânga"],
  ["up", "↑ Sus"],
  ["down", "↓ Jos"],
  ["auto", "Automat"],
  ["off", "Oprit"],
]

export function Cameras() {
  const camIds = useStore((s) => s.camIds)
  return (
    <section className="flex flex-col gap-3 p-3">
      <h2 className="flex items-center justify-between px-1 text-[13px] font-semibold">
        Camere
        <span className="font-normal text-ink-3">{camIds.length ? `${camIds.length} live` : "niciuna"}</span>
      </h2>
      {camIds.length ? (
        camIds.map((id) => <CamTile key={id} id={id} />)
      ) : (
        <div className="flex flex-col gap-2 rounded-lg border border-dashed border-edge-2 p-4 text-[13px] text-ink-2">
          <VideoOff className="size-4 text-ink-3" />
          Nicio cameră conectată.
          <code className="font-mono text-[11.5px] text-ink">python app.py --cam cam1=0:foh</code>
          <span className="text-ink-3">Fără cameră merge tot restul. Folosește Simulează.</span>
        </div>
      )}
    </section>
  )
}

function CamTile({ id }: { id: string }) {
  const c = useStore((s) => s.cams[id])
  const zones = useStore((s) => s.graph!.zones)
  const incidents = useStore((s) => s.incidents)
  const t = useNow(1000)
  void t
  const hot = Object.values(incidents).find((i) => i.camera === id && i.status !== "rezolvat" && now() - i.ts < 20)
  const live = c?.status === "live"

  return (
    <figure
      className={`group relative aspect-video overflow-hidden rounded-lg border bg-s2 transition-colors ${hot ? "border-crit" : "border-edge"}`}
    >
      <img src={`/stream/${id}`} alt={`Imagine live ${id.toUpperCase()}`} className={`size-full object-cover ${live ? "" : "invisible"}`} />
      {!live && <div className="absolute inset-0 grid place-items-center text-[13px] text-ink-3">Fără semnal</div>}
      <figcaption className="absolute inset-x-2 top-2 flex items-center gap-1.5">
        <span className="flex h-6 items-center gap-1.5 rounded-md bg-bp-bg/80 px-2 text-[12px] font-medium backdrop-blur">
          <span className={`size-1.5 rounded-full ${hot ? "bg-crit" : live ? "bg-go" : "bg-ink-3"}`} />
          <span className="font-mono">{id.toUpperCase()}</span>
          <span className="max-w-[120px] truncate text-ink-2">{c ? zones[c.zone]?.name : ""}</span>
        </span>
        {hot ? (
          <span className="ml-auto flex h-6 items-center rounded-md bg-crit px-2 text-[12px] font-semibold text-black">{TYPE_LABEL[hot.type]}</span>
        ) : (
          c && (
            <span className="ml-auto flex h-6 items-center rounded-md bg-bp-bg/80 px-2 font-mono text-[12px] text-ink-2 tnum backdrop-blur">
              {c.count ?? c.persons} pers.
            </span>
          )
        )}
      </figcaption>
      {c && <CamSettings id={id} direction={c.direction} />}
    </figure>
  )
}

function CamSettings({ id, direction }: { id: string; direction: string }) {
  const [turb, setTurb] = useState(3)
  const [down, setDown] = useState(3)
  const send = (k: string, v: string | number) => post(`/api/cam/${id}`, { [k]: v })
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          size="icon-sm"
          variant="secondary"
          className="absolute right-2 bottom-2 bg-bp-bg/80 opacity-0 backdrop-blur group-hover:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100"
          aria-label={`Setări ${id.toUpperCase()}`}
        >
          <SlidersHorizontal />
        </Button>
      </PopoverTrigger>
      <PopoverContent side="right" align="end" className="w-64">
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>Sensul normal de mers</Label>
            <Select defaultValue={direction} onValueChange={(v) => send("direction", v)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DIRS.map(([v, l]) => (
                  <SelectItem key={v} value={v}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label className="justify-between">
              Prag turbulență <span className="font-mono text-ink-2">×{turb}</span>
            </Label>
            <Slider min={1.5} max={8} step={0.5} value={[turb]} onValueChange={([v]) => setTurb(v)} onValueCommit={([v]) => send("turb_sens", v)} />
          </div>
          <div className="grid gap-2">
            <Label className="justify-between">
              Secunde la sol până la alertă <span className="font-mono text-ink-2">{down} s</span>
            </Label>
            <Slider min={1} max={6} step={0.5} value={[down]} onValueChange={([v]) => setDown(v)} onValueCommit={([v]) => send("down_secs", v)} />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
