import { Bell, Search, Settings } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Topbar({
  searchPlaceholder = "Search...",
  label,
}: {
  searchPlaceholder?: string
  label: string
}) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-border bg-background px-6 py-3">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder={searchPlaceholder}
          className="rounded-full bg-muted/50 pl-9"
        />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="size-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Settings">
          <Settings className="size-4" />
        </Button>
        <span className="ml-1 text-sm font-medium text-muted-foreground">
          {label}
        </span>
      </div>
    </header>
  )
}
