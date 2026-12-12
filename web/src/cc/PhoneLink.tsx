import { Smartphone } from "lucide-react"
import { useStore } from "@/lib/store"

/** codul QR pentru telefonul medicului M1 (aceeași rețea Wi-Fi) */
export function PhoneLink() {
  const lan = useStore((s) => s.lan)
  const port = useStore((s) => s.port)
  return (
    <div className="flex items-center gap-3 border-t border-edge p-3">
      <img src="/qr.svg?team=M1" alt="Cod QR pentru telefonul echipei M1" width={64} height={64} className="size-16 shrink-0 rounded-md bg-white p-1" />
      <div className="min-w-0 text-[12px] leading-snug">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold">
          <Smartphone className="size-3.5" />
          Telefonul lui M1
        </div>
        <div className="text-ink-3">Scanează pe același Wi-Fi.</div>
        <div className="truncate font-mono text-ink-2">
          {lan}:{port}/echipa/M1
        </div>
      </div>
    </div>
  )
}
