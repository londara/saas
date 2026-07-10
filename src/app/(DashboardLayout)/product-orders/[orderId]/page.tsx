import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ChevronRight,
  ClipboardList,
  ShoppingCart,
  Truck,
  UserRound,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { getOrder, orderTotals, money, statusStyle } from "@/lib/orders"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionCardHeader } from "@/components/dashboard/section-card-header"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default async function OrderDetailsPage({
  params,
}: {
  params: Promise<{ orderId: string }>
}) {
  const { orderId } = await params
  const order = getOrder(orderId)

  if (!order) {
    notFound()
  }

  const totals = orderTotals(order)
  const itemCount = order.items.reduce((sum, i) => sum + i.qty, 0)

  const info = [
    { label: "Order ID", value: order.id },
    { label: "Supplier ID", value: order.supplierId },
    { label: "Order Date", value: order.date },
    { label: "Payment Method", value: order.method },
  ]

  return (
    <main className="flex-1 space-y-6 p-6">
      {/* Breadcrumb + header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1 text-sm text-muted-foreground">
            <Link href="/product-orders" className="hover:text-foreground">
              Orders
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="font-medium text-indigo-600">{order.id}</span>
          </nav>
          <div className="mt-1 flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">Order Details</h1>
            <Badge className={cn("border-transparent", statusStyle[order.status])}>
              {order.status}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/product-orders">Back to Orders</Link>
          </Button>
          <Select defaultValue={order.status}>
            <SelectTrigger className="w-40" aria-label="Update status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Shipped">Shipped</SelectItem>
              <SelectItem value="Delivered">Delivered</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Customer Information */}
          <Card>
            <SectionCardHeader
              icon={UserRound}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="Customer Information"
            />
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs text-muted-foreground">Full Name</p>
                <p className="text-sm font-medium">{order.customer}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Email Address</p>
                <p className="text-sm font-medium">{order.email}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone Number</p>
                <p className="text-sm font-medium">{order.phone}</p>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card className="pb-0">
            <SectionCardHeader
              icon={ShoppingCart}
              iconClass="bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400"
              title="Order Items"
            />
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Product Name</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead className="text-center">Qty</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="pr-6 text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.items.map((item) => (
                    <TableRow key={item.sku}>
                      <TableCell className="pl-6 font-medium">{item.name}</TableCell>
                      <TableCell className="text-muted-foreground">{item.sku}</TableCell>
                      <TableCell className="text-center">{item.qty}</TableCell>
                      <TableCell className="text-right">{money(item.price)}</TableCell>
                      <TableCell className="pr-6 text-right font-semibold">
                        {money(item.price * item.qty)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Shipping & Delivery */}
          <Card>
            <SectionCardHeader
              icon={Truck}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="Shipping & Delivery"
            />
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <p className="text-xs text-muted-foreground">Street Address</p>
                <p className="text-sm font-medium">{order.shipping.address}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">City</p>
                <p className="text-sm font-medium">{order.shipping.city}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Zip Code</p>
                <p className="text-sm font-medium">{order.shipping.zip}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-muted-foreground">Shipping Method</p>
                <p className="text-sm font-medium">{order.shipping.method}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Order Summary */}
          <Card className="border-0 bg-indigo-600 text-white ring-0">
            <SectionCardHeader
              icon={ClipboardList}
              iconClass="bg-white/15 text-white"
              title="Order Summary"
            />
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm text-indigo-100">
                <div className="flex justify-between">
                  <span>Subtotal ({itemCount} items)</span>
                  <span className="font-medium text-white">{money(totals.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Fees</span>
                  <span className="font-medium text-white">{money(totals.shipping)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-medium text-white">{money(totals.tax)}</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/20 pt-3">
                <span className="text-sm font-medium">Total</span>
                <span className="text-2xl font-bold">{money(totals.total)}</span>
              </div>
            </CardContent>
          </Card>

          {/* Order Info */}
          <Card>
            <CardContent className="space-y-3">
              <h2 className="font-semibold">Order Info</h2>
              <dl className="space-y-2.5 text-sm">
                {info.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="text-right font-medium">{row.value}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Status</dt>
                  <dd>
                    <Badge className={cn("border-transparent", statusStyle[order.status])}>
                      {order.status}
                    </Badge>
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}