import { NavbarLeft } from "@/widgets/NavbarLeft"

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-full flex-1 bg-muted/40">
      <NavbarLeft />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  )
}
