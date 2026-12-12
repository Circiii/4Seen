import { useState } from "react"
import { Camera, Link2, Plus, Smartphone } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { post, useStore } from "@/lib/store"

type Src = "phone" | "webcam" | "link"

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
  const full = n >= 4
  const phoneUrl = httpsPort ? `https://${lan}:${httpsPort}/camera?zone=${zone}` : `http://${lan}:${port}/camera?zone=${zone}`

  async function add(s: string) {
    setBusy(true)
    try {
      const r = await post("/api/cams", { src: s, zone })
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
        <Button className="gap-2 bg-go text-black hover:bg-go/85">
          <Plus />
          Adaugă cameră
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>Ce filmează camera</Label>
            <Select value={zone} onValueChange={setZone}>
              <SelectTrigger className="w-full">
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

          <ToggleGroup type="single" variant="outline" spacing={0} value={src} onValueChange={(v) => v && setSrc(v as Src)} className="w-full">
            <ToggleGroupItem value="phone" className="flex-1 gap-1.5 text-[13px] data-[state=on]:bg-ink data-[state=on]:text-black">
              <Smartphone />
              Telefon
            </ToggleGroupItem>
            <ToggleGroupItem value="webcam" className="flex-1 gap-1.5 text-[13px] data-[state=on]:bg-ink data-[state=on]:text-black">
              <Camera />
              Laptop
            </ToggleGroupItem>
            <ToggleGroupItem value="link" className="flex-1 gap-1.5 text-[13px] data-[state=on]:bg-ink data-[state=on]:text-black">
              <Link2 />
              Link
            </ToggleGroupItem>
          </ToggleGroup>

          {full ? (
            <p className="text-[13px] text-ink-2">Sunt deja 4 camere pe hartă. Scoateți una ca să adăugați alta.</p>
          ) : src === "phone" ? (
            <div className="flex flex-col items-center gap-3 text-center">
              <img
                key={zone}
                src={`/qr.svg?cam=${zone}`}
                alt="Cod QR pentru camera telefonului"
                width={176}
                height={176}
                className="size-[176px] rounded-md bg-white p-2"
              />
              <ol className="list-inside list-decimal text-left text-[13px] leading-snug text-ink-2">
                <li>Scanați codul de pe același Wi-Fi.</li>
                <li>La avertismentul de certificat alegeți „Continuă”.</li>
                <li>Apăsați „Pornește camera” și îndreptați telefonul spre mulțime.</li>
              </ol>
              <div className="font-mono text-[11px] break-all text-ink-3">{phoneUrl}</div>
            </div>
          ) : src === "webcam" ? (
            <div className="grid gap-3">
              <p className="text-[13px] leading-snug text-ink-2">Folosește camera acestui laptop (sau iPhone-ul conectat ca webcam).</p>
              <Button disabled={busy} onClick={() => add("webcam")}>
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
              <p className="text-[13px] leading-snug text-ink-2">Live de pe YouTube, cameră IP (rtsp://…) sau telefon cu o aplicație de cameră IP.</p>
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=…"
                aria-label="Link de stream"
                className="h-9 rounded-md border border-edge-2 bg-s2 px-3 text-[13px] outline-none placeholder:text-ink-3 focus-visible:ring-2 focus-visible:ring-ink/40"
              />
              <Button type="submit" disabled={busy || !url.trim()}>
                {busy ? "Se conectează (până la 45 s)…" : "Adaugă streamul"}
              </Button>
            </form>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
