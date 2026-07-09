"use client"

import { Eye, MoreVertical, Printer, RefreshCw, XCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function OrderRowActions({ orderId }: { orderId: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Actions for order ${orderId}`}
        >
          <MoreVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>{orderId}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => alert(`View ${orderId}`)}>
          <Eye className="size-4" />
          View order
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => alert(`Update status of ${orderId}`)}>
          <RefreshCw className="size-4" />
          Update status
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => alert(`Print invoice for ${orderId}`)}>
          <Printer className="size-4" />
          Print invoice
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onSelect={() => alert(`Cancel ${orderId}`)}
        >
          <XCircle className="size-4" />
          Cancel order
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
