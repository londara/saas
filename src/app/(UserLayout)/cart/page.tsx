"use client"

import { useState } from "react"
import Link from "next/link"
import { Minus, Plus, ShieldCheck, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const SHIPPING = 5
const TAX_RATE = 0.08

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" })

const initialItems = [
  {
    id: "dripper",
    name: "Minimalist Ceramic Dripper",
    variant: "Matte Charcoal | Standard",
    price: 45,
    qty: 1,
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=200&q=60",
  },
  {
    id: "beans",
    name: "Artisan Ethiopia Whole Bean",
    variant: "500g | Medium Roast",
    price: 28,
    qty: 2,
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=200&q=60",
  },
  {
    id: "server",
    name: "Double-Walled Glass Server",
    variant: "600ml | Borosilicate",
    price: 32,
    qty: 1,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=200&q=60",
  },
]

const recommendations = [
  {
    name: "Earth-Tone Mug Set",
    price: "$38.00",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=500&q=60",
  },
  {
    name: "Gooseneck Electric Kettle",
    price: "$120.00",
    image:
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=500&q=60",
  },
  {
    name: "Precision Digital Scale",
    price: "$55.00",
    image:
      "https://images.unsplash.com/photo-1516315720917-231ef9acce48?auto=format&fit=crop&w=500&q=60",
  },
  {
    name: "Stainless Conical Burr Grinder",
    price: "$85.00",
    image:
      "https://images.unsplash.com/photo-1610889556528-9a770e32642f?auto=format&fit=crop&w=500&q=60",
  },
]

export default function CartPage() {
  const [items, setItems] = useState(initialItems)

  const setQty = (id: string, delta: number) =>
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, qty: Math.max(1, it.qty + delta) } : it
      )
    )

  const remove = (id: string) =>
    setItems((prev) => prev.filter((it) => it.id !== id))

  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0)
  const tax = subtotal * TAX_RATE
  const total = items.length ? subtotal + SHIPPING + tax : 0

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight">Your Shopping Cart</h1>
      <p className="text-sm text-muted-foreground">
        {items.length} {items.length === 1 ? "item" : "items"} currently in your bag.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Items */}
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex gap-4">
                <div
                  className="size-16 shrink-0 rounded-lg bg-muted bg-cover bg-center"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-xs text-indigo-600/80">{item.variant}</p>
                    </div>
                    <span className="font-semibold">{money(item.price)}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex w-fit items-center rounded-md border border-border">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="rounded-r-none"
                        aria-label="Decrease quantity"
                        onClick={() => setQty(item.id, -1)}
                      >
                        <Minus className="size-3.5" />
                      </Button>
                      <span className="w-8 text-center text-sm font-medium">
                        {item.qty}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="rounded-l-none"
                        aria-label="Increase quantity"
                        onClick={() => setQty(item.id, 1)}
                      >
                        <Plus className="size-3.5" />
                      </Button>
                    </div>
                    <button
                      onClick={() => remove(item.id)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-700"
                    >
                      <Trash2 className="size-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {items.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-sm text-muted-foreground">
                Your cart is empty.{" "}
                <Link href="/shop" className="font-medium text-indigo-600 hover:underline">
                  Continue shopping
                </Link>
              </CardContent>
            </Card>
          ) : null}
        </div>

        {/* Order summary */}
        <div>
          <Card className="lg:sticky lg:top-20">
            <CardContent className="space-y-4">
              <h2 className="font-semibold">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{money(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimated Shipping</span>
                  <span className="font-medium">
                    {money(items.length ? SHIPPING : 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimated Tax</span>
                  <span className="font-medium">{money(tax)}</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-4">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-lg font-bold text-indigo-600">
                  {money(total)}
                </span>
              </div>
              <Button
                className="w-full bg-indigo-600 text-white hover:bg-indigo-600/90"
                disabled={items.length === 0}
                onClick={() => alert("Proceeding to checkout")}
              >
                Proceed to Checkout
              </Button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="size-3.5" />
                Secure Checkout protected by SSL encryption.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recommendations */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight">You May Also Like</h2>
          <Link href="/categories" className="text-sm font-medium text-indigo-600 hover:underline">
            See all recommendations
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recommendations.map((rec) => (
            <Card key={rec.name} className="gap-0 overflow-hidden py-0">
              <div
                className="aspect-[4/3] bg-muted bg-cover bg-center"
                style={{ backgroundImage: `url('${rec.image}')` }}
              />
              <CardContent className="py-4">
                <h3 className="text-sm font-medium">{rec.name}</h3>
                <p className="mt-1 text-sm font-semibold text-indigo-600">{rec.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}