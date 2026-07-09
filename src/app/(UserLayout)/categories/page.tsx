import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { slugify } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const categoryFilters = [
  { name: "Electronics", checked: false },
  { name: "Lifestyle", checked: true },
  { name: "Home & Office", checked: true },
  { name: "Apparel", checked: false },
]

const products = [
  {
    name: "Lunar Mechanical Keyboard",
    desc: "Precision engineered switches with celestial-inspired aesthetics for...",
    price: "$189.00",
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=60",
  },
  {
    name: "Core Performance Leggings",
    desc: "Seamless, moisture-wicking fabric designed for peak athletic performan...",
    price: "$75.00",
    image:
      "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=600&q=60",
  },
  {
    name: "Artisan Ceramic Mug",
    desc: "Hand-thrown stoneware with a unique reactive glaze. Perfect for your...",
    price: "$32.00",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=60",
  },
  {
    name: "Zen Audio Headphones",
    desc: "Experience silence in high fidelity with advanced ANC technology.",
    price: "$249.00",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=60",
  },
  {
    name: "Smart Hydrate Bottle",
    desc: "Track your hydration goals with integrated sync and temperature sensing.",
    price: "$45.00",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=60",
  },
]

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl gap-8 px-4 py-8 lg:grid lg:grid-cols-[240px_1fr]">
      {/* Filters sidebar */}
      <aside className="mb-8 space-y-6 lg:mb-0">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button className="text-xs font-semibold text-indigo-600 hover:underline">
            CLEAR ALL
          </button>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Category
          </h3>
          <div className="mt-3 space-y-2.5">
            {categoryFilters.map((c) => (
              <Label
                key={c.name}
                className="flex items-center gap-2 text-sm font-normal"
              >
                <Checkbox defaultChecked={c.checked} />
                {c.name}
              </Label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Price Range
          </h3>
          <Slider
            defaultValue={[250]}
            min={0}
            max={500}
            className="mt-4 [&_[data-slot=slider-range]]:bg-indigo-600 [&_[data-slot=slider-thumb]]:border-indigo-600"
          />
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>$0</span>
            <span>$500+</span>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Rating
          </h3>
          <div className="mt-3 flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={cn(
                  "size-4",
                  star <= 4 ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"
                )}
              />
            ))}
            <span className="ml-1 text-xs text-muted-foreground">&amp; Up</span>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Shop All</h1>
            <p className="text-sm text-muted-foreground">
              Showing 12 results of 48 products
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Select defaultValue="best-selling">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="best-selling">Best Selling</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <Card key={product.name} className="group relative gap-0 overflow-hidden py-0">
              {product.badge ? (
                <span className="absolute left-3 top-3 z-10 rounded-md bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  {product.badge}
                </span>
              ) : null}
              <button
                className="absolute right-3 top-3 z-10 flex size-7 items-center justify-center rounded-full bg-background/90 text-muted-foreground shadow-sm transition-colors hover:text-rose-500"
                aria-label={`Add ${product.name} to wishlist`}
              >
                <Heart className="size-4" />
              </button>
              <Link href={`/product/${slugify(product.name)}`} className="block">
                <div
                  className="aspect-[4/3] bg-muted bg-cover bg-center"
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

          {/* Member exclusive */}
          <Card className="justify-center bg-indigo-600 text-white ring-0">
            <CardContent className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-indigo-200">
                Member Exclusive
              </p>
              <h3 className="text-xl font-bold leading-tight">
                Join Core+ For Early Access
              </h3>
              <p className="text-sm text-indigo-100">
                Get 20% off your first order and priority access to limited edition
                drops like the Lunar Collection.
              </p>
              <Button className="bg-white/20 text-white hover:bg-white/30">
                Sign Up Now
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Pagination */}
        <div className="mt-8 flex items-center justify-center gap-1">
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
          <span className="px-1 text-sm text-muted-foreground">…</span>
          <Button variant="outline" size="icon">
            8
          </Button>
          <Button variant="outline" size="icon" aria-label="Next page">
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}