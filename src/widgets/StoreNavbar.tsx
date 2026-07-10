"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, ShoppingCart, UserRound } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const links = [
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Dashboard", href: "/dashboard" },
]

export function StoreNavbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <Link href="/shop" className="text-lg font-bold tracking-tight text-indigo-600">
          CoreCommerce
        </Link>

        <nav className="hidden items-center gap-5 text-sm md:flex">
          {links.map((link) => {
            const active = link.href.startsWith("/") && pathname.startsWith(link.href)
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "relative py-1 font-medium transition-colors",
                  active
                    ? "text-indigo-600 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-indigo-600"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="relative ml-auto hidden w-full max-w-xs sm:block">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            className="rounded-full bg-muted/50 pl-9"
          />
        </div>

        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <Button variant="ghost" size="icon" aria-label="Cart" asChild>
            <Link href="/cart">
              <ShoppingCart className="size-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" aria-label="Account">
            <UserRound className="size-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}