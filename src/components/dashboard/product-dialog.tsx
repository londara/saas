"use client"

import { useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export type NewProduct = {
  name: string
  sku: string
  supplier: string
  price: number
  qty: number
}

export function ProductDialog({
  trigger,
  initial,
  title = "Add Product",
  description = "Add a new line item to this order.",
  submitLabel = "Add Product",
  onSubmit,
}: {
  trigger: ReactNode
  initial?: NewProduct
  title?: string
  description?: string
  submitLabel?: string
  onSubmit: (product: NewProduct) => void
}) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [sku, setSku] = useState("")
  const [supplier, setSupplier] = useState("")
  const [price, setPrice] = useState("")
  const [qty, setQty] = useState("1")

  const populate = (next: boolean) => {
    setOpen(next)
    if (next) {
      setName(initial?.name ?? "")
      setSku(initial?.sku ?? "")
      setSupplier(initial?.supplier ?? "")
      setPrice(initial ? String(initial.price) : "")
      setQty(initial ? String(initial.qty) : "1")
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onSubmit({
      name: name.trim(),
      sku: sku.trim(),
      supplier: supplier.trim(),
      price: Number(price) || 0,
      qty: Math.max(1, Number(qty) || 1),
    })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={populate}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-1.5">
              <Label htmlFor="pd-name">Product Name</Label>
              <Input
                id="pd-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Pro-Logic Mechanical Keyboard"
                autoFocus
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="pd-sku">SKU</Label>
                <Input
                  id="pd-sku"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="KB-992-BLK"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pd-supplier">Supplier</Label>
                <Input
                  id="pd-supplier"
                  value={supplier}
                  onChange={(e) => setSupplier(e.target.value)}
                  placeholder="NexGen Solutions"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="pd-price">Price ($)</Label>
                <Input
                  id="pd-price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pd-qty">Quantity</Label>
                <Input
                  id="pd-qty"
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button
              type="submit"
              disabled={!name.trim()}
              className="bg-indigo-600 text-white hover:bg-indigo-600/90"
            >
              {submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}