import { useState } from "react"
import { DeviceMobileCameraIcon, LaptopIcon, LinkSimpleIcon, PlusIcon, SpinnerGapIcon } from "@phosphor-icons/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Segmented } from "@/components/segmented"
import { post, useStore } from "@/lib/store"

type Src = "phone" | "webcam" | "link"

/** cât teren cuprinde cadrul: din asta se calculează densitatea (oameni pe m²) */
const AREAS = [
  { value: "25", label: "Aproape", hint: "~25 m², câteva rânduri de oameni" },
  { value: "60", label: "Mediu", hint: "~60 m², o porțiune de mulțime" },
  { value: "150", label: "Departe", hint: "~150 m², o zonă întreagă, de sus" },
] as const

/** adaugă o sursă live: telefonul (cod QR), camera laptopului sau un link de stream */
export function AddCamera() {
  const zones = useStore((s) => s.graph!.zones)
  const lan = useStore((s) => s.lan)
  const httpsPort = useStore((s) => s.httpsPort)
  const port = useStore((s) => s.port)
  const n = useStore((s) => s.camIds.length)
  const [src, setSrc] = useState<Src>("phone")
  const [zone, setZone] = useState("main")
  const [url, setUrl] = useState("")
  const [busy, setBusy] = useState(false)
  const [area, setArea] = useState<string>("60")
  const full = n >= 4
  const phoneUrl = httpsPort ? `https://${lan}:${httpsPort}/camera?zone=${zone}&area=${area}` : `http://${lan}:${port}/camera?zone=${zone}&area=${area}`

  async function add(s: string) {
    setBusy(true)
    try {
      const r = await post("/api/cams", { src: s, zone, view_area_m2: Number(area) })
      const j = await r.json().catch(() => ({}))
      if (!r.ok || !j.ok) toast.error(j.error || "Camera nu a pornit.")
      else {
        toast(`Cameră adăugată: ${zones[zone]?.name}.`)
        setUrl("")
      }
    } catch {
      toast.error("Serverul nu răspunde.")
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
        <Button className="h-8 gap-2 rounded-[8px] bg-go px-3 text-[12.5px] font-semibold text-[#04140a] hover:bg-go-hi">
          <PlusIcon weight="bold" className="size-4" />
          Adaugă cameră
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[340px] p-0">
        <div className="border-b border-edge px-4 py-3">
          <div className="text-[13px] font-semibold">Cameră nouă</div>
          <div className="mt-0.5 text-[12px] text-ink-3">Apare pe hartă în zona aleasă. Maximum 4 camere.</div>
        </div>
        <div className="grid gap-4 p-4">
          <div className="grid gap-1.5">
            <Label className="text-[12px] text-ink-2">Ce filmează</Label>
            <Select value={zone} onValueChange={setZone}>
              <SelectTrigger className="h-9 w-full rounded-[8px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {zoneList.map(([id, z]) => (
                  <SelectItem key={id} value={id}>
                    {z.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-1.5">
            <Label className="text-[12px] text-ink-2">Cât cuprinde cadrul</Label>
            <Segmented label="Cât cuprinde cadrul" value={area} onChange={setArea} options={AREAS.map((a) => ({ value: a.value, label: a.label }))} className="w-full [&>button]:flex-1 [&>button]:justify-center" />
            <div className="text-[11.5px] text-ink-3">{AREAS.find((a) => a.value === area)?.hint}. Din asta se calculează densitatea.</div>
          </div>

          <div className="grid gap-1.5">
            <Label className="text-[12px] text-ink-2">Sursa</Label>
            <Segmented<Src>
              label="Sursa"
              value={src}
              onChange={setSrc}
              className="w-full [&>button]:flex-1 [&>button]:justify-center"
              options={[
                { value: "phone", label: <><DeviceMobileCameraIcon weight="bold" className="size-4" />Telefon</> },
                { value: "webcam", label: <><LaptopIcon weight="bold" className="size-4" />Laptop</> },
                { value: "link", label: <><LinkSimpleIcon weight="bold" className="size-4" />Link</> },
              ]}
            />
          </div>

          {full ? (
            <p className="rounded-[8px] border border-warn/30 bg-warn/10 px-3 py-2 text-[12.5px] text-warn">Sunt deja 4 camere. Scoateți una din panoul camerei ca să adăugați alta.</p>
          ) : src === "phone" ? (
            <div className="grid grid-cols-[auto_1fr] items-start gap-3">
              <img
                key={zone + area}
                src={`/qr.svg?cam=${zone}&area=${area}`}
                alt="Cod QR pentru camera telefonului"
                width={132}
                height={132}
                className="size-[132px] rounded-[8px] bg-white p-1.5"
              />
              <ol className="grid list-inside list-decimal gap-1.5 text-[12.5px] leading-snug text-ink-2 marker:font-semibold marker:text-ink-3">
                <li>Scanați codul de pe același Wi-Fi.</li>
                <li>La avertismentul de certificat alegeți „Continuă”.</li>
                <li>„Pornește camera”, telefonul ținut orizontal, spre mulțime.</li>
              </ol>
              <div className="col-span-2 text-[11px] break-all text-ink-3 tnum">{phoneUrl}</div>
            </div>
          ) : src === "webcam" ? (
            <div className="grid gap-3">
              <p className="text-[12.5px] leading-snug text-ink-2">Camera acestui laptop, sau un iPhone conectat ca webcam.</p>
              <Button disabled={busy} onClick={() => add("webcam")} className="h-9 gap-2 rounded-[8px] font-semibold">
                {busy && <SpinnerGapIcon weight="bold" className="size-4 animate-spin" />}
                {busy ? "Se deschide camera…" : "Pornește camera laptopului"}
              </Button>
            </div>
          ) : (
            <form
              className="grid gap-3"
              onSubmit={(e) => {
                e.preventDefault()
                if (url.trim()) add(url.trim())
              }}
            >
              <p className="text-[12.5px] leading-snug text-ink-2">Live de pe YouTube, cameră IP (rtsp://…) sau o aplicație de cameră IP pe telefon.</p>
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="rtsp://… sau https://youtube.com/watch?v=…"
                aria-label="Link de stream"
                className="h-9 rounded-[8px] border border-edge-2 bg-s2 px-3 text-[13px] outline-none placeholder:text-ink-3 focus-visible:border-go/60"
              />
              <Button type="submit" disabled={busy || !url.trim()} className="h-9 gap-2 rounded-[8px] font-semibold">
                {busy && <SpinnerGapIcon weight="bold" className="size-4 animate-spin" />}
                {busy ? "Se conectează, până la 45 s…" : "Adaugă streamul"}
              </Button>
            </form>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
