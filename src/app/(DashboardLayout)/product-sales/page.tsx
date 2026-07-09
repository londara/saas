import {
  ChevronLeft,
  ChevronRight,
  Download,
  Package,
  TrendingDown,
  TrendingUp,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ProductRowActions } from "@/components/dashboard/product-row-actions"
import { Topbar } from "@/widgets/Topbar"

const stats = [
  { label: "Total Revenue", value: "$84,120", hint: "+15.3%", tone: "up" as const },
  { label: "Units Sold", value: "3,210", hint: "+9.1%", tone: "up" as const },
  { label: "Avg. Order Value", value: "$128.40", hint: "Stable", tone: "muted" as const },
  { label: "Return Rate", value: "1.8%", hint: "-0.4%", tone: "up" as const },
]

const toneClass = {
  up: "text-emerald-600",
  down: "text-rose-600",
  muted: "text-muted-foreground",
}

type SalesStatus = "Best Seller" | "Trending" | "Steady" | "Slow"

const rows: {
  name: string
  desc: string
  category: string
  units: number
  revenue: string
  target: number
  trend: "up" | "down"
  change: string
  status: SalesStatus
}[] = [
  {
    name: "Lunar Mechanical Keyboard",
    desc: "Wireless RGB, Brown Switches",
    category: "Electronics",
    units: 842,
    revenue: "$108,618",
    target: 92,
    trend: "up",
    change: "+24%",
    status: "Best Seller",
  },
  {
    name: "Core Performance Leggings",
    desc: "Seamless High Rise, Carbon",
    category: "Apparel",
    units: 512,
    revenue: "$35,072",
    target: 68,
    trend: "up",
    change: "+11%",
    status: "Trending",
  },
  {
    name: "Artisan Ceramic Mug",
    desc: "Handcrafted Speckled Cream",
    category: "Home & Decor",
    units: 328,
    revenue: "$7,872",
    target: 44,
    trend: "up",
    change: "+3%",
    status: "Steady",
  },
  {
    name: "Eco Glass Water Bottle",
    desc: "500ml, Sky Blue Sleeve",
    category: "Lifestyle",
    units: 96,
    revenue: "$3,072",
    target: 18,
    trend: "down",
    change: "-8%",
    status: "Slow",
  },
]

const statusStyle: Record<SalesStatus, string> = {
  "Best Seller": "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  Trending: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400",
  Steady: "bg-muted text-muted-foreground",
  Slow: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
}

export default function ProductSalesPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search sales..." label="Product Sales" />

      <main className="flex-1 space-y-6 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Product Sales</h1>
            <p className="text-sm text-muted-foreground">
              Track revenue and units sold across your product catalog.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">Last 30 Days</Button>
            <Button variant="outline">
              <Download className="size-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} size="sm">
              <CardContent className="space-y-1">
                <p className="text-[11px] font-medium tracking-wide uppercase text-muted-foreground">
                  {stat.label}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold">{stat.value}</span>
                  <span className={cn("text-xs font-medium", toneClass[stat.tone])}>
                    {stat.hint}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sales table */}
        <Card className="py-0">
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="pl-6">Image</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Units Sold</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead>Sales Target</TableHead>
                  <TableHead>Trend</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-10 pr-6" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell className="pl-6">
                      <div className="flex size-10 items-center justify-center rounded-md border border-border bg-muted text-muted-foreground">
                        <Package className="size-4" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{row.name}</div>
                      <div className="text-xs text-muted-foreground">{row.desc}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="rounded-md">
                        {row.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {row.units.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {row.revenue}
                    </TableCell>
                    <TableCell>
                      <div className="w-28 space-y-1">
                        <span className="text-xs font-medium">{row.target}%</span>
                        <Progress
                          value={row.target}
                          className="[&_[data-slot=progress-indicator]]:bg-indigo-600"
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-medium",
                          row.trend === "up" ? "text-emerald-600" : "text-rose-600"
                        )}
                      >
                        {row.trend === "up" ? (
                          <TrendingUp className="size-3.5" />
                        ) : (
                          <TrendingDown className="size-3.5" />
                        )}
                        {row.change}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn("border-transparent", statusStyle[row.status])}>
                        {row.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6">
                      <ProductRowActions product={row.name} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Footer / pagination */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">1-4</span> of{" "}
            <span className="font-medium text-foreground">248</span> products
          </p>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" aria-label="Previous page">
              <ChevronLeft className="size-4" />
            </Button>
            <Button size="icon" className="bg-indigo-600 text-white hover:bg-indigo-600/90">
              1
            </Button>
            <Button variant="outline" size="icon">
              2
            </Button>
            <Button variant="outline" size="icon">
              3
            </Button>
            <Button variant="outline" size="icon" aria-label="Next page">
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </main>
    </>
  )
}