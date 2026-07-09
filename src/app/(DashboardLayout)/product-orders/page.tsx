import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Download,
  MoreVertical,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Truck,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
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
import { DeliveryPerformanceChart } from "@/components/dashboard/delivery-performance-chart"
import { Topbar } from "@/widgets/Topbar"

const stats = [
  {
    label: "Total Orders",
    value: "1,482",
    hint: "+8.2%",
    tone: "up" as const,
    icon: ClipboardList,
    iconClass: "bg-muted text-foreground",
  },
  {
    label: "Pending",
    value: "24",
    hint: "Active",
    tone: "muted" as const,
    icon: Clock,
    iconClass: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
  },
  {
    label: "Shipped Today",
    value: "156",
    hint: "In Transit",
    tone: "muted" as const,
    icon: Truck,
    iconClass: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
  },
  {
    label: "Refund Rate",
    value: "0.4%",
    hint: "-2%",
    tone: "down" as const,
    icon: RotateCcw,
    iconClass: "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400",
  },
]

const toneClass = {
  up: "text-emerald-600",
  down: "text-rose-600",
  muted: "text-muted-foreground",
}

type OrderStatus = "Pending" | "Shipped" | "Delivered"

const orders: {
  id: string
  customer: string
  initials: string
  avatarClass: string
  date: string
  amount: string
  method: string
  status: OrderStatus
  action: string
}[] = [
  {
    id: "#ORD-9421",
    customer: "Jane Doe",
    initials: "JD",
    avatarClass: "bg-violet-100 text-violet-700",
    date: "Oct 24, 2023",
    amount: "$429.50",
    method: "Visa •••• 4242",
    status: "Pending",
    action: "View Details",
  },
  {
    id: "#ORD-9420",
    customer: "Marcus Smith",
    initials: "MS",
    avatarClass: "bg-indigo-100 text-indigo-700",
    date: "Oct 23, 2023",
    amount: "$1,204.00",
    method: "PayPal (msmith@email.com)",
    status: "Shipped",
    action: "Track Parcel",
  },
  {
    id: "#ORD-9419",
    customer: "Anita Lee",
    initials: "AL",
    avatarClass: "bg-orange-100 text-orange-700",
    date: "Oct 23, 2023",
    amount: "$89.99",
    method: "Apple Pay",
    status: "Delivered",
    action: "View Invoice",
  },
  {
    id: "#ORD-9418",
    customer: "Gregory King",
    initials: "GK",
    avatarClass: "bg-slate-200 text-slate-700",
    date: "Oct 22, 2023",
    amount: "$212.45",
    method: "Mastercard •••• 9876",
    status: "Delivered",
    action: "View Invoice",
  },
]

const statusStyle: Record<OrderStatus, string> = {
  Pending: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  Shipped: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400",
  Delivered: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
}

const paymentBreakdown = [
  {
    label: "Credit Card",
    value: 64,
    dot: "bg-indigo-600",
    bar: "[&_[data-slot=progress-indicator]]:bg-indigo-600",
  },
  {
    label: "Digital Wallets",
    value: 28,
    dot: "bg-indigo-400",
    bar: "[&_[data-slot=progress-indicator]]:bg-indigo-400",
  },
  {
    label: "Others",
    value: 8,
    dot: "bg-orange-500",
    bar: "[&_[data-slot=progress-indicator]]:bg-orange-500",
  },
]

export default function ProductOrdersPage() {
  return (
    <>
      {/* Top bar */}
      <Topbar
        searchPlaceholder="Search orders, customers, or ID..."
        label="Product Orders"
      />

      {/* Content */}
      <main className="flex-1 space-y-6 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Product Orders</h1>
            <p className="text-sm text-muted-foreground">
              Real-time logistics and fulfillment orchestration.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <SlidersHorizontal className="size-4" />
              Filter
            </Button>
            <Button asChild className="bg-indigo-600 text-white hover:bg-indigo-600/90">
              <Link href="/product-orders/manual-entry">
                <Plus className="size-4" />
                Manual Entry
              </Link>
            </Button>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} size="sm">
                <CardContent className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div
                      className={cn(
                        "flex size-9 items-center justify-center rounded-lg",
                        stat.iconClass
                      )}
                    >
                      <Icon className="size-4" />
                    </div>
                    <span className={cn("text-xs font-medium", toneClass[stat.tone])}>
                      {stat.hint}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-medium tracking-wide uppercase text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-semibold">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Recent Activity */}
        <Card className="py-0">
          <CardHeader className="items-center px-6 pt-6">
            <CardTitle>Recent Activity</CardTitle>
            <CardAction className="flex items-center gap-1 self-center">
              <Button variant="ghost" size="icon-sm" aria-label="Download">
                <Download className="size-4" />
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="More options">
                <MoreVertical className="size-4" />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Order ID</TableHead>
                  <TableHead>Customer Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="pl-6 font-medium text-indigo-600">
                      {order.id}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar size="sm">
                          <AvatarFallback className={cn("text-[10px] font-semibold", order.avatarClass)}>
                            {order.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{order.customer}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {order.date}
                    </TableCell>
                    <TableCell className="font-medium">{order.amount}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {order.method}
                    </TableCell>
                    <TableCell>
                      <Badge className={cn("border-transparent", statusStyle[order.status])}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6">
                      <Button
                        variant="link"
                        size="sm"
                        className="h-auto px-0 text-indigo-600"
                      >
                        {order.action}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <div className="flex items-center justify-between px-6 pb-5 pt-1">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-medium text-foreground">4</span> of{" "}
              <span className="font-medium text-foreground">1,482</span> orders
            </p>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon-sm" aria-label="Previous page">
                <ChevronLeft className="size-4" />
              </Button>
              <Button variant="outline" size="icon-sm" aria-label="Next page">
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Bottom widgets */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Delivery Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <DeliveryPerformanceChart />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {paymentBreakdown.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <span className={cn("size-2 rounded-full", item.dot)} />
                      {item.label}
                    </span>
                    <span className="font-medium">{item.value}%</span>
                  </div>
                  <Progress value={item.value} className={item.bar} />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
