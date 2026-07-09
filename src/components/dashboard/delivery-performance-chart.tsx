"use client"

import { Bar, BarChart, XAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const data = [
  { day: "Mon", delivered: 62, pending: 14 },
  { day: "Tue", delivered: 78, pending: 16 },
  { day: "Wed", delivered: 96, pending: 18 },
  { day: "Thu", delivered: 41, pending: 12 },
  { day: "Fri", delivered: 72, pending: 15 },
]

const chartConfig = {
  delivered: { label: "Delivered", color: "var(--color-indigo-600)" },
  pending: { label: "Pending", color: "var(--color-indigo-200)" },
} satisfies ChartConfig

export function DeliveryPerformanceChart() {
  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-56 w-full">
      <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={12}
          className="text-[11px]"
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar
          dataKey="delivered"
          stackId="a"
          fill="var(--color-delivered)"
          maxBarSize={48}
        />
        <Bar
          dataKey="pending"
          stackId="a"
          fill="var(--color-pending)"
          radius={[6, 6, 0, 0]}
          maxBarSize={48}
        />
      </BarChart>
    </ChartContainer>
  )
}
