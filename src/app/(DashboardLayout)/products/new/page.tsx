"use client"

import Link from "next/link"
import {
  Boxes,
  ChevronRight,
  Image as ImageIcon,
  Info,
  Tag,
  Upload,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionCardHeader } from "@/components/dashboard/section-card-header"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

export default function AddProductPage() {
  return (
    <main className="flex-1 space-y-6 p-6">
      {/* Breadcrumb + header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1 text-sm text-muted-foreground">
            <Link href="/products" className="hover:text-foreground">
              Products
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="font-medium text-indigo-600">Add New Product</span>
          </nav>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Add New Product
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/products">Cancel</Link>
          </Button>
          <Button
            className="bg-indigo-600 text-white hover:bg-indigo-600/90"
            onClick={() => alert("Product saved")}
          >
            Save Product
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* General Information */}
          <Card>
            <SectionCardHeader
              icon={Info}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="General Information"
            />
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" placeholder="e.g. Premium Ergonomic Chair" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="sku">SKU</Label>
                  <Input id="sku" placeholder="CH-992-BLK" />
                </div>
                <div className="space-y-1.5">
                  <Label>Category</Label>
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electronics">Electronics</SelectItem>
                      <SelectItem value="apparel">Apparel</SelectItem>
                      <SelectItem value="home-decor">Home &amp; Decor</SelectItem>
                      <SelectItem value="lifestyle">Lifestyle</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the product features, benefits, and specifications..."
                  className="min-h-28 resize-none"
                />
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <SectionCardHeader
              icon={Tag}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="Pricing"
            />
            <CardContent className="space-y-2">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label htmlFor="price">Price ($)</Label>
                  <PriceInput id="price" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="compare">Compare-at Price</Label>
                  <PriceInput id="compare" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="cost">Cost per item</Label>
                  <PriceInput id="cost" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Customers won&apos;t see the cost per item. This is for margin
                tracking.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Media */}
          <Card>
            <SectionCardHeader
              icon={ImageIcon}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="Media"
            />
            <CardContent className="space-y-3">
              <button
                type="button"
                onClick={() => alert("Upload media")}
                className="flex w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-8 text-center transition-colors hover:bg-muted/60"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-background text-muted-foreground ring-1 ring-border">
                  <Upload className="size-4" />
                </span>
                <span className="text-sm font-medium text-indigo-600">
                  Click to upload or drag and drop
                </span>
                <span className="text-xs text-muted-foreground">
                  SVG, PNG, JPG or GIF (max. 800x400px)
                </span>
              </button>
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="flex aspect-square items-center justify-center rounded-lg bg-muted text-muted-foreground"
                  >
                    <ImageIcon className="size-5" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Inventory */}
          <Card>
            <SectionCardHeader
              icon={Boxes}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="Inventory"
            />
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input id="stock" type="number" defaultValue={0} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="threshold">Low Stock Threshold</Label>
                <Input id="threshold" type="number" defaultValue={5} />
              </div>
              <Label className="flex items-center gap-2 text-sm font-normal">
                <Switch />
                Track inventory
              </Label>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}

function PriceInput({ id }: { id: string }) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
        $
      </span>
      <Input id={id} type="number" step="0.01" placeholder="0.00" className="pl-7" />
    </div>
  )
}