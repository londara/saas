import { StoreNavbar } from "@/widgets/StoreNavbar"
import { StoreFooter } from "@/widgets/StoreFooter"

export default function UserLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-svh flex-1 flex-col bg-background">
      <StoreNavbar />
      <div className="flex-1">{children}</div>
      <StoreFooter />
    </div>
  )
}