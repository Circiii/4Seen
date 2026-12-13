import { motion } from "motion/react"
import { DeviceMobileCameraIcon } from "@phosphor-icons/react"
import { useStore } from "@/lib/store"
import { DOCK_H, GAP, MAP_PADDING, RAIL_L, RAIL_R, useTier } from "@/cc/layout"

/** modul Live fără nicio cameră: un singur pas clar, scanarea codului de pe telefon. Card de sticlă în zona centrală */
export function LiveEmpty() {
  const lan = useStore((s) => s.lan)
  const httpsPort = useStore((s) => s.httpsPort)
  const pub = useStore((s) => s.publicUrl)
  const compact = useTier() === "compact"
  return (
    <div
      className="pointer-events-none absolute z-10 grid place-items-center"
      style={
        compact
          ? { left: 12, right: 12, top: MAP_PADDING.top, bottom: 24 }
          : { left: GAP + RAIL_L + GAP, right: GAP + RAIL_R + GAP, top: MAP_PADDING.top, bottom: GAP + DOCK_H + 56 }
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="glass-light pointer-events-auto flex w-full max-w-[480px] items-center gap-5 p-5"
      >
        <img
          src="/qr.svg?cam=main&area=60"
          alt="Cod QR pentru camera telefonului"
          width={132}
          height={132}
          className="size-[132px] shrink-0 rounded-[14px] bg-white p-1.5"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[12.5px] text-ink-2">
            <span className="size-1.5 rounded-full bg-crit" />
            Live · fără camere
          </div>
          <h2 className="mt-2 text-[26px] leading-[1.05] font-light text-ink">Nicio cameră conectată</h2>
          <p className="mt-2 text-[13px] leading-snug text-ink-2">
            Scanați codul cu telefonul, țineți-l orizontal și îndreptați-l spre mulțime. Pentru altă zonă, laptop sau link: „Adaugă cameră”.
          </p>
          {(pub || httpsPort) && (
            <p className="mt-2 flex items-center gap-1.5 text-[11.5px] break-all text-ink-3 tnum">
              <DeviceMobileCameraIcon className="size-3.5 shrink-0" aria-hidden />
              {pub ?? `https://${lan}:${httpsPort}`}/camera
            </p>
          )}
        </div>
      </motion.div>
    </div>
  )
}
