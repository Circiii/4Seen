import { ScrollArea } from "@/components/ui/scroll-area"
import { useStore } from "@/lib/store"
import { ROLE } from "@/lib/format"
import type { Team, TeamStatus } from "@/lib/types"

const ORDER: Record<string, number> = { medic: 0, sec: 1, steward: 2 }
const STATUS: Record<TeamStatus, string> = {
  liber: "Liber",
  alocat: "Așteaptă confirmarea",
  "în drum": "În drum",
  "la fața locului": "La fața locului",
  repoziționare: "Se mută",
}

export function Teams() {
  const teams = useStore((s) => s.teams)
  const list = Object.values(teams).sort((a, b) => ORDER[a.type] - ORDER[b.type] || a.id.localeCompare(b.id))
  const free = list.filter((t) => t.status === "liber").length

  return (
    <section className="flex min-h-0 flex-1 flex-col border-t border-edge">
      <h2 className="flex items-center justify-between px-4 pt-3 pb-2 text-[13px] font-semibold">
        Echipe
        <span className="font-normal text-ink-3">
          {free} din {list.length} libere
        </span>
      </h2>
      <ScrollArea className="min-h-0 flex-1">
        <ul className="px-2 pb-3">
          {list.map((t) => (
            <TeamRow key={t.id} t={t} />
          ))}
        </ul>
      </ScrollArea>
    </section>
  )
}

function TeamRow({ t }: { t: Team }) {
  const inc = useStore((s) => (t.incident ? s.incidents[t.incident] : undefined))
  const zones = useStore((s) => s.graph!.zones)
  const nodes = useStore((s) => s.graph!.nodes)
  const busy = t.status !== "liber"
  const where = inc ? inc.zone_name : nodes[t.node]?.name ?? ""
  const tone = t.status === "alocat" ? "text-warn" : busy ? "text-go" : "text-ink-3"
  void zones

  return (
    <li className="flex h-11 items-center gap-3 rounded-md px-2 hover:bg-s2">
      <span
        className={`grid size-7 shrink-0 place-items-center rounded-full font-mono text-[11px] font-semibold ${
          busy ? "bg-go text-black" : "border border-edge-2 text-ink"
        }`}
      >
        {t.id}
      </span>
      <div className="min-w-0 flex-1 leading-tight">
        <div className="text-[13px]">{ROLE[t.type]}</div>
        <div className="truncate text-[12px] text-ink-3">{where}</div>
      </div>
      <span className={`shrink-0 text-[12px] ${tone}`}>{STATUS[t.status]}</span>
    </li>
  )
}
