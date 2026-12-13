import { useState } from "react"
import { DeviceMobileCameraIcon, LaptopIcon, LinkSimpleIcon, PlusIcon, SpinnerGapIcon } from "@phosphor-icons/react"
import { toast } from "sonner"
import AnimatedTabs from "@/components/ui/animated-tabs"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { post, useStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { MENU, TitlePill } from "./shell/tools"

type Src = "phone" | "webcam" | "link"
type Area = "25" | "60" | "150"

/** cât teren cuprinde cadrul: din asta se calculează densitatea (oameni pe m²) */
const AREAS: { value: Area; label: string; hint: string }[] = [
  { value: "25", label: "Aproape", hint: "~25 m², câteva rânduri de oameni" },
  { value: "60", label: "Mediu", hint: "~60 m², o porțiune de mulțime" },
  { value: "150", label: "Departe", hint: "~150 m², o zonă întreagă, de sus" },
]

const BTN =
  "flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13.5px] font-medium text-primary-foreground transition-[filter,opacity] duration-150 hover:brightness-110 disabled:pointer-events-none disabled:opacity-50"

/** adaugă o sursă live: telefonul (cod QR), camera laptopului sau un link de stream */
export function AddCamera() {
  const zones = useStore((s) => s.graph!.zones)
  const lan = useStore((s) => s.lan)
  const httpsPort = useStore((s) => s.httpsPort)
  const port = useStore((s) => s.port)
  const pub = useStore((s) => s.publicUrl)
  const n = useStore((s) => s.camIds.length)
  const max = useStore((s) => s.maxCams)
  const [src, setSrc] = useState<Src>("phone")
  const [zone, setZone] = useState("main")
  const [url, setUrl] = useState("")
  const [busy, setBusy] = useState(false)
  const [area, setArea] = useState<Area>("60")
  const full = n >= max
  const base = pub ?? (httpsPort ? `https://${lan}:${httpsPort}` : `http://${lan}:${port}`)
  const phoneUrl = `${base}/camera?zone=${zone}&area=${area}`

  async function add(s: string) {
    setBusy(true)
    try {
      const r = await post("/api/cams", { src: s, zone, view_area_m2: Number(area) })
      const j = await r.json().catch(() => ({}))
      if (!r.ok || !j.ok) toast.error(j.error || "Camera nu a pornit")
      else {
        toast(`Cameră adăugată: ${zones[zone]?.name}`)
        setUrl("")
      }
    } catch {
      toast.error("Serverul nu răspunde")
    } finally {
      setBusy(false)
    }
  }

  const zoneList = Object.entries(zones)
    .filter(([, z]) => z.type !== "service")
    .sort((a, b) => a[1].name.localeCompare(b[1].name, "ro"))

  return (
    <Popover>
      <PopoverTrigger asChild>
        <TitlePill icon={<PlusIcon className="size-4" />}>
          Adaugă cameră
          <span className="text-ink-3 tnum">
            {n}/{max}
          </span>
        </TitlePill>
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} className={cn(MENU, "w-[360px] gap-0 p-0")}>
        <div className="px-5 pt-4 pb-3">
          <div className="text-[15px] text-ink">Cameră nouă</div>
          <div className="mt-0.5 text-[12.5px] text-ink-3">Apare pe hartă în zona aleasă. Maximum {max} camere; mai multe telefoane în aceeași zonă acoperă o sală întreagă</div>
        </div>
        <div className="grid gap-4 px-5 pb-5">
          <div className="grid gap-1.5">
            <Label className="text-[12px] font-normal text-ink-3">Ce filmează</Label>
            <Select value={zone} onValueChange={setZone}>
              <SelectTrigger className="glass-pill h-10 w-full px-4 text-[13.5px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className={cn(MENU, "rounded-[16px]")}>
                {zoneList.map(([id, z]) => (
                  <SelectItem key={id} value={id} className="rounded-[10px] text-[13px]">
                    {z.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-1.5">
            <Label className="text-[12px] font-normal text-ink-3">Cât cuprinde cadrul</Label>
            <AnimatedTabs<Area>
              aria-label="Cât cuprinde cadrul"
              variant="segment"
              activeTab={area}
              onChange={setArea}
              layoutId="add-cam-area"
              className="w-full"
              tabClassName="h-8 px-2 text-[13px] font-normal"
              tabs={AREAS.map((a) => ({ id: a.value, label: a.label }))}
            />
            <div className="text-[12px] text-ink-3">{AREAS.find((a) => a.value === area)?.hint}. Din asta se calculează densitatea</div>
          </div>

          <div className="grid gap-1.5">
            <Label className="text-[12px] font-normal text-ink-3">Sursa</Label>
            <AnimatedTabs<Src>
              aria-label="Sursa"
              variant="segment"
              activeTab={src}
              onChange={setSrc}
              layoutId="add-cam-src"
              className="w-full"
              tabClassName="h-8 gap-1.5 px-2 text-[13px] font-normal"
              tabs={[
                { id: "phone", label: "Telefon", icon: <DeviceMobileCameraIcon className="size-4" /> },
                { id: "webcam", label: "Laptop", icon: <LaptopIcon className="size-4" /> },
                { id: "link", label: "Link", icon: <LinkSimpleIcon className="size-4" /> },
              ]}
            />
          </div>

          {full ? (
            <p className="rounded-[14px] border border-warn/30 bg-warn/10 px-3.5 py-2.5 text-[12.5px] text-warn">
              Sunt deja {max} camere. Scoateți una din fereastra camerei ca să adăugați alta
            </p>
          ) : src === "phone" ? (
            <div className="glass-inset grid grid-cols-[auto_1fr] items-start gap-3 p-3">
              <img
                key={zone + area}
                src={`/qr.svg?cam=${zone}&area=${area}`}
                alt="Cod QR pentru camera telefonului"
                width={124}
                height={124}
                className="size-[124px] rounded-[10px] bg-white p-1.5"
              />
              <ol className="grid list-inside list-decimal gap-1.5 text-[12.5px] leading-snug text-ink-2 marker:text-ink-3">
                {pub ? (
                  <li>Scanați codul: merge de pe orice rețea, și de pe date mobile</li>
                ) : (
                  <>
                    <li>Scanați codul de pe același Wi-Fi</li>
                    <li>La avertismentul de certificat alegeți „Continuă”</li>
                  </>
                )}
                <li>„Pornește camera”, telefonul ținut orizontal, spre mulțime</li>
              </ol>
              <div className="col-span-2 text-[11px] break-all text-ink-3 tnum">{phoneUrl}</div>
            </div>
          ) : src === "webcam" ? (
            <div className="grid gap-3">
              <p className="text-[12.5px] leading-snug text-ink-2">Camera acestui laptop, sau un iPhone conectat ca webcam</p>
              <button type="button" disabled={busy} onClick={() => add("webcam")} className={BTN}>
                {busy && <SpinnerGapIcon className="size-4 animate-spin" />}
                {busy ? "Se deschide camera…" : "Pornește camera laptopului"}
              </button>
            </div>
          ) : (
            <form
              className="grid gap-3"
              onSubmit={(e) => {
                e.preventDefault()
                if (url.trim()) add(url.trim())
              }}
            >
              <p className="text-[12.5px] leading-snug text-ink-2">Live de pe YouTube, cameră IP (rtsp://…) sau o aplicație de cameră IP pe telefon</p>
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="rtsp://… sau https://youtube.com/watch?v=…"
                aria-label="Link de stream"
                className="glass-pill h-10 px-4 text-[13px] outline-none placeholder:text-ink-3 focus-visible:border-white/30"
              />
              <button type="submit" disabled={busy || !url.trim()} className={BTN}>
                {busy && <SpinnerGapIcon className="size-4 animate-spin" />}
                {busy ? "Se conectează, până la 45 s…" : "Adaugă streamul"}
              </button>
            </form>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
