import type { ComponentType, ReactNode } from "react"

import { cn } from "@/lib/utils"
import { CardTitle } from "@/components/ui/card"

// CardHeader is a CSS grid and can't lay an icon + title out inline, so this
// flex-based header is used for the section cards. It relies on the parent
// Card's own vertical padding/gap for spacing.
export function SectionCardHeader({
  icon: Icon,
  iconClass,
  title,
  action,
}: {
  icon: ComponentType<{ className?: string }>
  iconClass: string
  title: string
  action?: ReactNode
}) {
  return (
    <div className="flex items-center gap-3 px-6">
      <span
        className={cn(
          "flex size-9 items-center justify-center rounded-lg",
          iconClass
        )}
      >
        <Icon className="size-4" />
      </span>
      <CardTitle className="text-lg">{title}</CardTitle>
      {action ? <div className="ml-auto">{action}</div> : null}
    </div>
  )
}