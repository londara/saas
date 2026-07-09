"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ChevronRight,
  Search,
  ShieldCheck,
  ShoppingCart,
  Star,
  StarHalf,
  Truck,
} from "lucide-react"

import { cn } from "@/lib/utils"
import type { Product } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const tabs = ["Product Specifications", "Customer Reviews"] as const

function Rating({ rating, reviews }: { rating: number; reviews: number }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex text-amber-400">
        {Array.from({ length: 5 }, (_, i) => {
          if (i < full)
            return <Star key={i} className="size-4 fill-amber-400" />
          if (i === full && half)
            return <StarHalf key={i} className="size-4 fill-amber-400" />
          return <Star key={i} className="size-4 text-muted-foreground/40" />
        })}
      </div>
      <span className="text-sm font-medium">{rating.toFixed(1)}</span>
      <span className="text-sm text-muted-foreground">({reviews} Reviews)</span>
    </div>
  )
}

export function ProductDetail({ product }: { product: Product }) {
  const [color, setColor] = useState(0)
  const [option, setOption] = useState(0)
  const [activeImage, setActiveImage] = useState(0)
  const [tab, setTab] = useState<(typeof tabs)[number]>("Product Specifications")

  const thumbs = [product.image, product.image, product.image, product.image]

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/categories" className="hover:text-foreground">
          Categories
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="font-medium text-foreground">{product.category}</span>
      </nav>

      <div className="mt-4 grid gap-8 lg:grid-cols-2">
        {/* Gallery */}
        <div className="flex gap-3">
          <div className="flex flex-col gap-3">
            {thumbs.map((thumb, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
                className={cn(
                  "size-16 shrink-0 overflow-hidden rounded-lg bg-muted bg-cover bg-center ring-1 transition",
                  activeImage === i ? "ring-2 ring-indigo-600" : "ring-border"
                )}
                style={{ backgroundImage: `url('${thumb}')` }}
              />
            ))}
          </div>
          <div
            className="relative aspect-square flex-1 overflow-hidden rounded-xl bg-muted bg-cover bg-center ring-1 ring-border"
            style={{ backgroundImage: `url('${thumbs[activeImage]}')` }}
          >
            <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/90 text-muted-foreground shadow-sm">
              <Search className="size-4" />
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
              {product.series}
            </p>
            <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <Rating rating={product.rating} reviews={product.reviews} />
              <span className="text-muted-foreground">|</span>
              <span className="text-muted-foreground">SKU: {product.sku}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-indigo-600">{product.price}</span>
            {product.oldPrice ? (
              <span className="text-lg text-muted-foreground line-through">
                {product.oldPrice}
              </span>
            ) : null}
            {product.save ? (
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                SAVE {product.save}
              </span>
            ) : null}
          </div>

          <p className="text-sm text-muted-foreground">{product.description}</p>

          {/* Color */}
          <div className="space-y-2">
            <p className="text-sm font-medium">
              {product.colorLabel}:{" "}
              <span className="text-muted-foreground">
                {color === 0 ? product.colorName : `Option ${color + 1}`}
              </span>
            </p>
            <div className="flex items-center gap-2">
              {product.colors.map((c, i) => (
                <button
                  key={c}
                  onClick={() => setColor(i)}
                  aria-label={`Select color ${i + 1}`}
                  className={cn(
                    "size-7 rounded-full ring-1 ring-border transition",
                    color === i && "ring-2 ring-indigo-600 ring-offset-2 ring-offset-background"
                  )}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Options */}
          <div className="space-y-2">
            <p className="text-sm font-medium">{product.optionLabel}</p>
            <div className="grid grid-cols-2 gap-2">
              {product.options.map((opt, i) => (
                <button
                  key={opt.label}
                  onClick={() => setOption(i)}
                  className={cn(
                    "rounded-lg border p-3 text-left transition-colors",
                    option === i
                      ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-500/10"
                      : "border-border hover:bg-muted"
                  )}
                >
                  <div className="text-sm font-medium">{opt.label}</div>
                  <div className="text-xs text-muted-foreground">{opt.hint}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button asChild className="bg-indigo-600 text-white hover:bg-indigo-600/90">
              <Link href="/cart">
                <ShoppingCart className="size-4" />
                Add to Cart
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10"
            >
              <Link href="/cart">Buy Now</Link>
            </Button>
          </div>

          {/* Assurance box */}
          <Card size="sm" className="bg-muted/40">
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Truck className="size-5 text-indigo-600" />
                <div>
                  <p className="text-sm font-medium">Free Premium Shipping</p>
                  <p className="text-xs text-muted-foreground">
                    Estimated delivery: Oct 12 - Oct 14
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="size-5 text-indigo-600" />
                <div>
                  <p className="text-sm font-medium">2-Year Limited Warranty</p>
                  <p className="text-xs text-muted-foreground">
                    Covers all mechanical defects
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10">
        <div className="flex gap-6 border-b border-border">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "relative pb-3 text-sm font-medium transition-colors",
                tab === t
                  ? "text-indigo-600 after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-full after:bg-indigo-600"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Product Specifications" ? (
          <div className="mt-6 grid gap-x-12 gap-y-4 sm:grid-cols-2">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center justify-between border-b border-border/60 pb-3 text-sm"
              >
                <span className="text-muted-foreground">{spec.label}</span>
                <span className="font-medium text-indigo-600/90">{spec.value}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 text-sm text-muted-foreground">
            {product.reviews} customer reviews · {product.rating.toFixed(1)} average
            rating. Reviews coming soon.
          </div>
        )}
      </div>
    </div>
  )
}