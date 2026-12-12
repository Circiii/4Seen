import { motion } from "motion/react"
import { DeviceMobileCameraIcon } from "@phosphor-icons/react"
import { useStore } from "@/lib/store"

/** modul Live fără nicio cameră: un singur pas clar, scanarea codului de pe telefon */
export function LiveEmpty() {
  const lan = useStore((s) => s.lan)
  const httpsPort = useStore((s) => s.httpsPort)
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-auto absolute top-1/2 left-1/2 z-10 flex w-[460px] -translate-x-1/2 -translate-y-1/2 items-center gap-5 rounded-[12px] border border-edge-2 bg-s1/95 p-5 shadow-[0_24px_60px_-12px_rgb(0_0_0/0.7)] backdrop-blur-md"
    >
      <img
        src="/qr.svg?cam=main&area=60"
        alt="Cod QR pentru camera telefonului"
        width={140}
        height={140}
        className="size-[140px] shrink-0 rounded-[8px] bg-white p-1.5"
      />
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-[12px] font-semibold text-crit">
          <span className="size-1.5 rounded-[2px] bg-crit" />
          Mod Live
        </div>
        <h2 className="mt-1.5 font-display text-[30px] leading-[0.95] uppercase">Nicio cameră conectată</h2>
        <p className="mt-2 text-[13px] leading-snug text-ink-2">
          Scanați codul cu telefonul, țineți-l orizontal și îndreptați-l spre mulțime. Pentru altă zonă, laptop sau link: „Adaugă cameră”.
        </p>
        {httpsPort && (
          <p className="mt-2 flex items-center gap-1.5 text-[11px] break-all text-ink-3 tnum">
            <DeviceMobileCameraIcon weight="bold" className="size-3.5 shrink-0" />
            https://{lan}:{httpsPort}/camera
          </p>
        )}
      </div>
    </motion.div>
  )
}
