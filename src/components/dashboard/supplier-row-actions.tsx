"use client"

import { Ban, Eye, Mail, MoreVertical, Pencil } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function SupplierRowActions({ supplier }: { supplier: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Actions for ${supplier}`}
        >
          <MoreVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel className="truncate">{supplier}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => alert(`View ${supplier}`)}>
          <Eye className="size-4" />
          View profile
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => alert(`Edit ${supplier}`)}>
          <Pencil className="size-4" />
          Edit supplier
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => alert(`Contact ${supplier}`)}>
          <Mail className="size-4" />
          Contact
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onSelect={() => alert(`Suspend ${supplier}`)}
        >
          <Ban className="size-4" />
          Suspend
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
