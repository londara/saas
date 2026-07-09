import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  Headphones,
  Heart,
  Lock,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { slugify } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

const IMG = {
  hero: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=60",
  electronics:
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=60",
  homeDecor:
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=60",
  apparel:
    "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=700&q=60",
  sale: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=60",
}

const products = [
  {
    name: "Core Watch Series 5",
    desc: "Advanced health tracking with a refined titanium finish.",
    price: "$299.00",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=60",
  },
  {
    name: "Executive Leather Tote",
    desc: "Full-grain leather craftsmanship for the modern commute.",
    price: "$185.00",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=60",
  },
  {
    name: "Ambient Sphere Lamp",
    desc: "Warm, dimmable ambient lighting for any space.",
    price: "$120.00",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=60",
  },
  {
    name: "Sonic Pro Headphones",
    desc: "Studio-grade sound with adaptive noise cancellation.",
    price: "$349.00",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=60",
  },
]

const features = [
  { icon: Truck, title: "Free Global Shipping", desc: "On all orders over $150.00 USD" },
  { icon: ShieldCheck, title: "2-Year Warranty", desc: "Coverage on all electronics" },
  { icon: Headphones, title: "Expert Support", desc: "24/7 assistance for premium members" },
  { icon: Lock, title: "Secure Checkout", desc: "Protected by AES-256 encryption" },
]

const countdown = [
  { value: "12", label: "Hours" },
  { value: "45", label: "Mins" },
  { value: "08", label: "Secs" },
]

function CategoryCard({
  title,
  desc,
  image,
  className,
}: {
  title: string
  desc: string
  image: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "group relative flex items-end overflow-hidden rounded-xl bg-cover bg-center p-5",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.05)), url('${image}')`,
      }}
    >
      <div className="text-white">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-white/80">{desc}</p>
      </div>
    </div>
  )
}

export default function ShopPage() {
  return (
    <div className="bg-muted/30">
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-2">
        <div className="space-y-5">
          <span className="inline-flex rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
            Premium Selection
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Elevate Your Everyday Essentials.
          </h1>
          <p className="max-w-md text-muted-foreground">
            Discover a curated collection of high-performance electronics, designer
            apparel, and modern home decor tailored for the professional lifestyle.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" className="bg-indigo-600 text-white hover:bg-indigo-600/90">
              Shop Now
            </Button>
            <Button size="lg" variant="outline">
              View Trends
            </Button>
          </div>
        </div>
        <div
          className="aspect-[4/3] rounded-2xl bg-cover bg-center shadow-lg ring-1 ring-border"
          style={{ backgroundImage: `url('${IMG.hero}')` }}
        />
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Featured Categories
            </h2>
            <p className="text-sm text-muted-foreground">
              Explore our most popular departments
            </p>
          </div>
          <Link href="/categories" className="text-sm font-medium text-indigo-600 hover:underline">
            View All Categories
          </Link>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 lg:col-span-2">
            <CategoryCard
              title="Electronics"
              desc="Next-gen gadgets for the modern professional"
              image={IMG.electronics}
              className="h-52"
            />
            <CategoryCard
              title="Home Decor"
              desc="Modern accents to transform your space"
              image={IMG.homeDecor}
              className="h-52"
            />
          </div>
          <CategoryCard
            title="Apparel"
            desc="Timeless styles for every occasion"
            image={IMG.apparel}
            className="min-h-[26rem]"
          />
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">New Arrivals</h2>
            <p className="text-sm text-muted-foreground">
              The latest additions to our premium catalog
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" className="rounded-full" aria-label="Previous">
              <ChevronLeft className="size-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full" aria-label="Next">
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Card key={product.name} className="group relative gap-0 overflow-hidden py-0">
              <button
                className="absolute right-3 top-3 z-10 flex size-7 items-center justify-center rounded-full bg-background/90 text-muted-foreground shadow-sm transition-colors hover:text-rose-500"
                aria-label={`Add ${product.name} to wishlist`}
              >
                <Heart className="size-4" />
              </button>
              <Link href={`/product/${slugify(product.name)}`} className="block">
                <div
                  className="aspect-square bg-muted bg-cover bg-center"
                  style={{ backgroundImage: `url('${product.image}')` }}
                />
                <CardContent className="space-y-2 pt-4">
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="line-clamp-2 text-xs text-muted-foreground">
                    {product.desc}
                  </p>
                </CardContent>
              </Link>
              <CardContent className="flex items-center justify-between pb-4 pt-3">
                <span className="text-lg font-semibold text-indigo-600">
                  {product.price}
                </span>
                <Button
                  size="sm"
                  className="bg-indigo-600 text-white hover:bg-indigo-600/90"
                >
                  <ShoppingCart className="size-4" />
                  Add
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Seasonal Sale */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid overflow-hidden rounded-2xl bg-neutral-900 text-white md:grid-cols-2">
          <div className="space-y-5 p-8 sm:p-10">
            <h2 className="text-3xl font-bold tracking-tight">Seasonal Refresh Sale</h2>
            <p className="max-w-md text-sm text-white/70">
              Up to 40% off on selected premium items from our Apparel and Home Decor
              categories. Limited time offer.
            </p>
            <Button className="bg-white text-neutral-900 hover:bg-white/90">
              Explore the Sale
            </Button>
            <div className="flex items-center gap-3 pt-2">
              {countdown.map((unit, i) => (
                <div key={unit.label} className="flex items-center gap-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold tabular-nums">{unit.value}</div>
                    <div className="text-[10px] uppercase tracking-wide text-white/60">
                      {unit.label}
                    </div>
                  </div>
                  {i < countdown.length - 1 ? (
                    <span className="text-2xl font-bold text-white/40">:</span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
          <div
            className="min-h-56 bg-cover bg-center"
            style={{ backgroundImage: `url('${IMG.sale}')` }}
          />
        </div>
      </section>

      {/* Newsletter + features */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Join Our Inner Circle</h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Receive early access to new arrivals, exclusive discounts, and professional
            styling tips directly to your inbox.
          </p>
          <form
            className="flex max-w-md items-center gap-2"
            action="#"
          >
            <Input type="email" placeholder="Enter your email" className="bg-background" />
            <Button className="bg-indigo-600 text-white hover:bg-indigo-600/90">
              Subscribe
            </Button>
          </form>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                  <Icon className="size-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}