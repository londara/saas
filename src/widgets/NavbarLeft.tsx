"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ClipboardList,
  LayoutDashboard,
  Package,
  Store,
  TrendingUp,
  Truck,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Products", icon: Package, href: "/products" },
  { label: "Product Sales", icon: TrendingUp, href: "/product-sales" },
  { label: "Product Orders", icon: ClipboardList, href: "/product-orders" },
  { label: "Suppliers", icon: Truck, href: "/suppliers" },
]

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

export function NavbarLeft() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 hidden h-svh w-60 shrink-0 flex-col self-start border-r border-border bg-background lg:flex">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex size-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
          <Store className="size-5" />
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight">StoreControl</p>
          <p className="text-[10px] font-medium tracking-widest text-muted-foreground">
            ADMIN CONSOLE
          </p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-2">
        {navItems.map(({ label, icon: Icon, href }) => (
          <Link
            key={label}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive(pathname, href)
                ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3 border-t border-border px-4 py-4">
        <Avatar>
          <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Alex Chen" />
          <AvatarFallback>AC</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">Alex Chen</p>
          <p className="truncate text-xs text-muted-foreground">General Manager</p>
        </div>
      </div>
    </aside>
  )
}
