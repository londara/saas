import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Package,
  Plus,
  SlidersHorizontal,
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
  { label: "Total Products", value: "1,284", hint: "+4.2%", tone: "up" as const },
  { label: "Low Stock Alerts", value: "12", hint: "Warning", tone: "warn" as const },
  { label: "Inventory Value", value: "$42.8k", hint: "Stable", tone: "muted" as const },
  { label: "Out of Stock", value: "3", hint: "!", tone: "danger" as const },
]

const toneClass = {
  up: "text-emerald-600",
  warn: "text-amber-600",
  muted: "text-muted-foreground",
  danger: "text-rose-600",
}

type ProductStatus = "Active" | "Low Stock" | "Out of Stock"

const products: {
  name: string
  desc: string
  sku: string
  category: string
  price: string
  units: number
  stock: number
  status: ProductStatus
}[] = [
  {
    name: "Lunar Mechanical Keyboard",
    desc: "Wireless RGB, Brown Switches",
    sku: "KB-2024-LUN",
    category: "Electronics",
    price: "$129.00",
    units: 42,
    stock: 55,
    status: "Active",
  },
  {
    name: "Core Performance Leggings",
    desc: "Seamless High Rise, Carbon",
    sku: "AW-CORE-04",
    category: "Apparel",
    price: "$68.50",
    units: 8,
    stock: 12,
    status: "Low Stock",
  },
  {
    name: "Artisan Ceramic Mug",
    desc: "Handcrafted Speckled Cream",
    sku: "HM-MUG-CRM",
    category: "Home & Decor",
    price: "$24.00",
    units: 124,
    stock: 90,
    status: "Active",
  },
  {
    name: "Eco Glass Water Bottle",
    desc: "500ml, Sky Blue Sleeve",
    sku: "LIF-BOT-SKB",
    category: "Lifestyle",
    price: "$32.00",
    units: 0,
    stock: 0,
    status: "Out of Stock",
  },
]

const statusStyle: Record<ProductStatus, string> = {
  Active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  "Low Stock": "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  "Out of Stock": "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400",
}

export default function ProductsPage() {
  return (
    <>
      {/* Top bar */}
      <Topbar searchPlaceholder="Search inventory..." label="Products" />

      {/* Content */}
      <main className="flex-1 space-y-6 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Product Inventory
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage and track your global store catalog and stock levels.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild className="bg-indigo-600 text-white hover:bg-indigo-600/90">
              <Link href="/products/new">
                <Plus className="size-4" />
                Add New Product
              </Link>
            </Button>
            <Button variant="outline">
              <SlidersHorizontal className="size-4" />
              Filters
            </Button>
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

        {/* Product table */}
        <Card className="py-0">
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="pl-6">Image</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead>Stock Level</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-10 pr-6" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.sku}>
                    <TableCell className="pl-6">
                      <div className="flex size-10 items-center justify-center rounded-md border border-border bg-muted text-muted-foreground">
                        <Package className="size-4" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{product.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {product.desc}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {product.sku}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="rounded-md">
                        {product.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {product.price}
                    </TableCell>
                    <TableCell>
                      <div className="w-28 space-y-1">
                        <span className="text-xs font-medium">
                          {product.units} units
                        </span>
                        <Progress
                          value={product.stock}
                          className="[&_[data-slot=progress-indicator]]:bg-indigo-600"
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn("border-transparent", statusStyle[product.status])}>
                        {product.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6">
                      <ProductRowActions product={product.name} />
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
            Showing <span className="font-medium text-foreground">1-10</span> of{" "}
            <span className="font-medium text-foreground">1,284</span> products
          </p>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" aria-label="Previous page">
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              size="icon"
              className="bg-indigo-600 text-white hover:bg-indigo-600/90"
            >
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
