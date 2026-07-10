"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ChevronRight,
  CreditCard,
  Minus,
  Package,
  Pencil,
  Plus,
  ShoppingCart,
  Trash2,
  Truck,
  UserRound,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SectionCardHeader } from "@/components/dashboard/section-card-header"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  ProductDialog,
  type NewProduct,
} from "@/components/dashboard/product-dialog"

const SHIPPING_FEE = 12.5
const TAX_RATE = 0.08

const paymentMethods = ["Credit Card", "PayPal", "Bank Transfer", "Net 30"]

const initialItems = [
  {
    name: "Pro-Logic Mechanical Keyboard",
    sku: "KB-992-BLK",
    supplier: "NexGen Solutions",
    price: 129,
    qty: 1,
  },
  {
    name: "ErgoMouse Wireless G2",
    sku: "MS-411-SLV",
    supplier: "Apex Logistics",
    price: 65,
    qty: 2,
  },
]

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" })

export default function ManualOrderEntryPage() {
  const [items, setItems] = useState(initialItems)
  const [payment, setPayment] = useState("Credit Card")

  const setQty = (sku: string, delta: number) =>
    setItems((prev) =>
      prev.map((it) =>
        it.sku === sku ? { ...it, qty: Math.max(1, it.qty + delta) } : it
      )
    )

  const addItem = (product: NewProduct) =>
    setItems((prev) => [
      ...prev,
      {
        ...product,
        sku: product.sku || `ITEM-${prev.length + 1}`,
        supplier: product.supplier || "—",
      },
    ])

  const updateItem = (originalSku: string, product: NewProduct) =>
    setItems((prev) =>
      prev.map((it) =>
        it.sku === originalSku
          ? { ...product, sku: product.sku || originalSku, supplier: product.supplier || "—" }
          : it
      )
    )

  const removeItem = (sku: string) =>
    setItems((prev) => prev.filter((it) => it.sku !== sku))

  const itemCount = items.reduce((sum, it) => sum + it.qty, 0)
  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0)
  const tax = subtotal * TAX_RATE
  const total = subtotal + SHIPPING_FEE + tax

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
            <span className="font-medium text-indigo-600">Manual Entry</span>
          </nav>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Manual Order Entry
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/product-orders">Cancel</Link>
          </Button>
          <Button
            className="bg-indigo-600 text-white hover:bg-indigo-600/90"
            onClick={() => alert("Order created")}
          >
            Create Order
          </Button>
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
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="customer">Customer Name</Label>
                <div className="relative">
                  <Input
                    id="customer"
                    placeholder="Search existing customers or type new..."
                    className="pr-9"
                  />
                  <UserRound className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="customer@example.com" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card className="pb-0">
            <SectionCardHeader
              icon={ShoppingCart}
              iconClass="bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400"
              title="Order Items"
              action={
                <ProductDialog
                  onSubmit={addItem}
                  trigger={
                    <Button
                      size="sm"
                      className="bg-indigo-600 text-white hover:bg-indigo-600/90"
                    >
                      <Plus className="size-4" />
                      Add Product
                    </Button>
                  }
                />
              }
            />
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Product Name</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-center">Quantity</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="pr-6 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((it) => (
                    <TableRow key={it.sku}>
                      <TableCell className="pl-6">
                        <div className="flex items-center gap-3">
                          <div className="flex size-9 items-center justify-center rounded-md border border-border bg-muted text-muted-foreground">
                            <Package className="size-4" />
                          </div>
                          <span className="font-medium">{it.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{it.sku}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {it.supplier}
                      </TableCell>
                      <TableCell className="text-right">{money(it.price)}</TableCell>
                      <TableCell>
                        <div className="mx-auto flex w-fit items-center rounded-md border border-border">
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            className="rounded-r-none"
                            aria-label="Decrease quantity"
                            onClick={() => setQty(it.sku, -1)}
                          >
                            <Minus className="size-3.5" />
                          </Button>
                          <span className="w-8 text-center text-sm font-medium">
                            {it.qty}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            className="rounded-l-none"
                            aria-label="Increase quantity"
                            onClick={() => setQty(it.sku, 1)}
                          >
                            <Plus className="size-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        {money(it.price * it.qty)}
                      </TableCell>
                      <TableCell className="pr-6">
                        <div className="flex items-center justify-end gap-1">
                          <ProductDialog
                            title="Edit Product"
                            description="Update this line item."
                            submitLabel="Save Changes"
                            initial={it}
                            onSubmit={(product) => updateItem(it.sku, product)}
                            trigger={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Edit ${it.name}`}
                              >
                                <Pencil className="size-4" />
                              </Button>
                            }
                          />
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`Remove ${it.name}`}
                            className="text-rose-600 hover:text-rose-700"
                            onClick={() => removeItem(it.sku)}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="border-t border-border bg-muted/40 px-6 py-3 text-center text-xs text-muted-foreground">
                Adding products manually updates real-time inventory levels.
              </p>
            </CardContent>
          </Card>

          {/* Shipping & Delivery */}
          <Card>
            <SectionCardHeader
              icon={Truck}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="Shipping & Delivery"
            />
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="street">Street Address</Label>
                <Input id="street" placeholder="123 Commerce Way, Suite 100" />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="Austin" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="zip">Zip Code</Label>
                  <Input id="zip" placeholder="78701" />
                </div>
                <div className="space-y-1.5">
                  <Label>Shipping Method</Label>
                  <Select defaultValue="standard">
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard Ground (3-4 days)</SelectItem>
                      <SelectItem value="express">Express (1-2 days)</SelectItem>
                      <SelectItem value="overnight">Overnight</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Payment & Billing */}
          <Card>
            <SectionCardHeader
              icon={CreditCard}
              iconClass="bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400"
              title="Payment & Billing"
            />
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Payment Method</Label>
                <RadioGroup
                  value={payment}
                  onValueChange={setPayment}
                  className="grid grid-cols-2 gap-2"
                >
                  {paymentMethods.map((method) => (
                    <Label
                      key={method}
                      htmlFor={method}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm font-medium transition-colors",
                        payment === method
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"
                          : "border-border hover:bg-muted"
                      )}
                    >
                      <RadioGroupItem value={method} id={method} />
                      {method}
                    </Label>
                  ))}
                </RadioGroup>
              </div>
              <Label className="flex items-center gap-2 text-sm font-normal">
                <Checkbox defaultChecked />
                Same as shipping address
              </Label>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card className="border-0 bg-indigo-600 text-white ring-0">
            <CardHeader>
              <CardTitle className="text-lg text-white">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm text-indigo-100">
                <div className="flex justify-between">
                  <span>Subtotal ({itemCount} items)</span>
                  <span className="font-medium text-white">{money(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Fees</span>
                  <span className="font-medium text-white">{money(SHIPPING_FEE)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-medium text-white">{money(tax)}</span>
                </div>
              </div>
              <div className="border-t border-white/20 pt-3">
                <p className="text-[11px] font-medium tracking-wide uppercase text-indigo-100">
                  Total Amount
                </p>
                <p className="text-3xl font-bold">{money(total)}</p>
              </div>
              <Button
                className="w-full bg-white text-indigo-700 hover:bg-white/90"
                onClick={() => alert("Order created")}
              >
                Create Order
              </Button>
              <p className="text-center text-xs italic text-indigo-100">
                Review all items before finalizing.
              </p>
            </CardContent>
          </Card>

          {/* Internal Order Notes */}
          <Card className="border border-dashed border-border bg-transparent shadow-none ring-0">
            <CardContent>
              <Textarea
                placeholder="Add any special instructions for the fulfillment team..."
                className="min-h-24 resize-none border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}