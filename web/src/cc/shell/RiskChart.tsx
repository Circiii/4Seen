import { CartesianGrid, Line, LineChart, ReferenceDot, ReferenceLine, XAxis, YAxis } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import type { Mode } from "@/lib/types"
import { clockAt } from "./history"
import type { Row } from "./RiskCard"

const config = {
  past: { label: "Până acum", color: "var(--bp-ink)" },
  fc: { label: "Prognoză", color: "var(--bp-ink)" },
  hot: { label: "Vârf", color: "var(--bp-gold)" },
} satisfies ChartConfig

/** Graficul cardului „Risc medical”: istoricul zonei și prognoza ei, cu pragul critic și vârful. */
export default function RiskChart({
  rows,
  x0,
  x1,
  now,
  nowV,
  peak,
  yMax,
  crit,
  histMode,
}: {
  rows: Row[]
  x0: number
  x1: number
  now: number
  nowV: number | null
  peak: { t: number; v: number } | null
  yMax: number
  crit: number
  histMode: Mode
}) {
  const xTicks: number[] = []
  for (let t = Math.ceil(x0 / 15) * 15; t <= x1; t += 15) xTicks.push(t)
  const yTicks = [0, 1, 2, 3].map((k) => Math.round(((yMax * (k + 1)) / 4) * 10) / 10)
  const peakFrac = peak ? (peak.t - x0) / (x1 - x0) : 0
  return (
  <ChartContainer config={config} className="mt-2 aspect-auto h-[136px] w-full" initialDimension={{ width: 280, height: 136 }}>
    <LineChart data={rows} margin={{ top: 18, right: 0, bottom: 0, left: 0 }}>
      <CartesianGrid vertical={false} stroke="rgb(255 255 255 / 0.07)" />
      <XAxis
        dataKey="t"
        type="number"
        domain={[x0, x1]}
        ticks={xTicks}
        tickFormatter={(t: number) => clockAt(histMode, t)}
        tickLine={false}
        axisLine={false}
        tickMargin={8}
        fontSize={10.5}
        allowDataOverflow
      />
      <YAxis
        orientation="right"
        domain={[0, yMax]}
        ticks={yTicks}
        tickFormatter={(v: number) => v.toLocaleString("ro-RO")}
        tickLine={false}
        axisLine={false}
        width={26}
        fontSize={10.5}
        allowDataOverflow
      />
      <ReferenceLine y={crit} stroke="rgb(255 255 255 / 0.5)" strokeDasharray="5 4" />
      <ReferenceLine
        x={now}
        stroke="rgb(255 255 255 / 0.45)"
        strokeDasharray="1.5 3"
        label={{ value: "Acum", position: "top", fill: "var(--bp-ink)", fontSize: 11, offset: 6 }}
      />
      <Line dataKey="past" type="monotone" stroke="var(--color-past)" strokeWidth={2} dot={false} connectNulls isAnimationActive={false} />
      <Line dataKey="fc" type="monotone" stroke="var(--color-fc)" strokeOpacity={0.75} strokeWidth={1.6} strokeDasharray="1.5 4" strokeLinecap="round" dot={false} connectNulls isAnimationActive={false} />
      <Line dataKey="hot" type="monotone" stroke="var(--color-hot)" strokeWidth={2} dot={false} isAnimationActive={false} />
      {peak && (
        <ReferenceDot
          x={peak.t}
          y={peak.v}
          r={3.5}
          fill="var(--bp-gold)"
          stroke="none"
          label={{
            value: `Vârf · ${clockAt("demo", peak.t)}`,
            position: peakFrac > 0.72 ? "left" : peak.v > yMax * 0.7 ? "bottom" : "top",
            fill: "var(--bp-gold)",
            fontSize: 11,
            offset: 8,
          }}
        />
      )}
      {nowV != null && <ReferenceDot x={now} y={nowV} r={4} fill="var(--bp-ink)" stroke="none" />}
    </LineChart>
  </ChartContainer>
  )
}
