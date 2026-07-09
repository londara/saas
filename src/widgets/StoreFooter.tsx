import Link from "next/link"
import { AtSign, Globe, Share2 } from "lucide-react"

const columns = [
  {
    title: "Company",
    links: ["About Us", "Contact", "Careers", "Investors"],
  },
  {
    title: "Support",
    links: ["Shipping Info", "Returns & Refunds", "Order Tracking", "FAQ"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Settings", "Accessibility"],
  },
]

export function StoreFooter() {
  return (
    <footer className="border-t border-border bg-muted/60">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <p className="text-lg font-bold tracking-tight">CoreCommerce</p>
            <p className="max-w-xs text-sm text-muted-foreground">
              Defining the standard of excellence in professional e-commerce since
              2024.
            </p>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Link href="#" aria-label="Share" className="hover:text-foreground">
                <Share2 className="size-4" />
              </Link>
              <Link href="#" aria-label="Email" className="hover:text-foreground">
                <AtSign className="size-4" />
              </Link>
              <Link href="#" aria-label="Website" className="hover:text-foreground">
                <Globe className="size-4" />
              </Link>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="hover:text-foreground">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <p className="text-xs text-muted-foreground">
            © 2024 CoreCommerce Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}