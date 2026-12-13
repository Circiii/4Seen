// Sub sugestia din alertă: de ce nu merge echipa cea mai apropiată și ce rută s-a recalculat pe drum.
import { ArrowsSplitIcon, PathIcon } from "@phosphor-icons/react"
import { mmss } from "@/lib/format"
import type { Incident } from "@/lib/types"

export function RouteNotes({ i }: { i: Incident }) {
  const near = i.nearest
  const rr = i.reroutes?.length ? i.reroutes[i.reroutes.length - 1] : null
  const moving = i.status === "alocat" || i.status === "în drum"
  if (!moving || (!near && !rr)) return null
  return (
    <div className="mt-1.5 grid gap-1 pl-[22px] text-[12px] leading-snug">
      {near && i.status === "alocat" && (
        <p className="flex gap-1.5 text-ink-3">
          <PathIcon className="mt-[2px] size-3.5 shrink-0" aria-hidden />
          <span>
            {near.team} e mai aproape ({near.m} m), dar prin mulțime ar ajunge în <span className="text-ink-2 tnum">{mmss(near.eta)}</span>
          </span>
        </p>
      )}
      {rr && (
        <p className="flex gap-1.5 text-warn">
          <ArrowsSplitIcon className="mt-[2px] size-3.5 shrink-0" aria-hidden />
          <span>
            Rută recalculată: {rr.why}
            <span className="tnum">{rr.gain_s > 0 ? `, câștigă ${mmss(rr.gain_s)}` : rr.gain_s < 0 ? `, +${mmss(-rr.gain_s)}` : ""}</span>
          </span>
        </p>
      )}
    </div>
  )
}
