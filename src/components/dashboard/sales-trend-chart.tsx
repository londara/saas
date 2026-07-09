"use client"

import { Bar, BarChart, XAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const HIGHLIGHT = "var(--color-indigo-600)"
const MUTED = "var(--color-indigo-200)"

const data = [
  { label: "WK 1", revenue: 18240, fill: MUTED },
  { label: "WK 2", revenue: 24680, fill: MUTED },
  { label: "WK 3", revenue: 31200, fill: MUTED },
  { label: "WK 4", revenue: 46800, fill: HIGHLIGHT },
  { label: "PRESENT", revenue: 33150, fill: MUTED },
]

const chartConfig = {
  revenue: {
    label: "Revenue",
  },
} satisfies ChartConfig

export function SalesTrendChart() {
  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-56 w-full">
      <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={12}
          className="text-[11px]"
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              hideIndicator
              formatter={(value) => `$${Number(value).toLocaleString()}`}
            />
          }
        />
        <Bar dataKey="revenue" radius={[6, 6, 0, 0]} maxBarSize={44} />
      </BarChart>
    </ChartContainer>
  )
}
