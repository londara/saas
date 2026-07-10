import Link from "next/link"
import { Download, Store, TrendingDown, TrendingUp } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SalesTrendChart } from "@/components/dashboard/sales-trend-chart"
import { Topbar } from "@/widgets/Topbar"

const stats = [
  {
    label: "Total Sales",
    value: "$128,430.50",
    delta: "+12.5%",
    hint: "vs last month",
    trend: "up" as const,
  },
  {
    label: "Total Orders",
    value: "1,402",
    delta: "+8.2%",
    hint: "vs last month",
    trend: "up" as const,
  },
  {
    label: "Active Products",
    value: "843",
    delta: "-2.1%",
    hint: "stock depletion",
    trend: "down" as const,
  },
]

const distribution = [
  { category: "Electronics", value: 45 },
  { category: "Fashion", value: 30 },
  { category: "Home & Kitchen", value: 15 },
  { category: "Others", value: 10 },
]

const orders = [
  {
    id: "#ORD-9421",
    customer: "Sarah Jenkins",
    product: "Wireless Earbuds Pro",
    amount: "$249.00",
    status: "Completed" as const,
  },
  {
    id: "#ORD-9420",
    customer: "Michael Ross",
    product: "Smart Home Hub",
    amount: "$129.50",
    status: "Processing" as const,
  },
  {
    id: "#ORD-9419",
    customer: "Emma Watson",
    product: "Mechanical Keyboard",
    amount: "$180.00",
    status: "Cancelled" as const,
  },
  {
    id: "#ORD-9418",
    customer: "James Bond",
    product: "Titanium Watch Case",
    amount: "$420.00",
    status: "Completed" as const,
  },
]

const statusVariant = {
  Completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  Processing: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  Cancelled: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400",
}

export function Dashboard() {
  return (
    <>
      {/* Top bar */}
      <Topbar
        searchPlaceholder="Search orders, products..."
        label="Dashboard Overview"
      />

      {/* Content */}
      <main className="flex-1 space-y-6 p-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Store Insights</h1>
          <p className="text-sm text-muted-foreground">
            Real-time performance insights for your store location.
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} size="sm">
              <CardHeader>
                <CardDescription className="text-[11px] font-medium tracking-wide uppercase">
                  {stat.label}
                </CardDescription>
                <CardTitle className="text-2xl">{stat.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-medium",
                    stat.trend === "up" ? "text-emerald-600" : "text-rose-600"
                  )}
                >
                  {stat.trend === "up" ? (
                    <TrendingUp className="size-3.5" />
                  ) : (
                    <TrendingDown className="size-3.5" />
                  )}
                  {stat.delta}
                  <span className="text-muted-foreground">{stat.hint}</span>
                </span>
              </CardContent>
            </Card>
          ))}

          {/* Top supplier card */}
          <Card size="sm">
            <CardHeader>
              <CardDescription className="text-[11px] font-medium tracking-wide uppercase">
                Top Supplier
              </CardDescription>
              <CardTitle className="text-2xl">Global LogiX</CardTitle>
            </CardHeader>
            <CardContent>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600">
                <Store className="size-3.5" />
                98% Reliability
              </span>
            </CardContent>
          </Card>
        </div>

        {/* Charts row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Sales Trend</CardTitle>
              <CardDescription>
                Revenue performance across the last 30 days
              </CardDescription>
              <CardAction className="self-center">
                <Button variant="outline" size="sm">
                  Last 30 Days
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <SalesTrendChart />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Order Distribution</CardTitle>
              <CardDescription>Orders by product category</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {distribution.map((item) => (
                <div key={item.category} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{item.category}</span>
                    <span className="font-medium">{item.value}%</span>
                  </div>
                  <Progress value={item.value} className="[&_[data-slot=progress-indicator]]:bg-indigo-600" />
                </div>
              ))}
              <Button className="w-full bg-indigo-600 text-white hover:bg-indigo-600/90">
                <Download className="size-4" />
                Download Detailed Report
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Orders + help row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="items-center">
              <CardTitle>Recent Orders</CardTitle>
              <CardAction className="self-center">
                <Button asChild variant="link" size="sm" className="text-indigo-600">
                  <Link href="/product-sales">View All</Link>
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium text-indigo-600">
                        {order.id}
                      </TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {order.product}
                      </TableCell>
                      <TableCell className="font-medium">{order.amount}</TableCell>
                      <TableCell>
                        <Badge
                          className={cn("border-transparent", statusVariant[order.status])}
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Need help card */}
          <Card className="justify-center bg-indigo-600 text-white ring-0">
            <CardHeader>
              <CardTitle className="text-white">Need help?</CardTitle>
              <CardDescription className="text-indigo-100">
                Access our store management support center for assistance with
                operations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="bg-white text-indigo-700 hover:bg-white/90">
                Support Center
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}