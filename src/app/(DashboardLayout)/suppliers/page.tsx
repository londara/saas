import Link from "next/link"
import {
  ArrowDownUp,
  BarChart3,
  Clock,
  Download,
  FileText,
  ListFilter,
  MapPin,
  Plus,
  ShieldCheck,
  Star,
  Timer,
  TriangleAlert,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SupplierRowActions } from "@/components/dashboard/supplier-row-actions"
import { Topbar } from "@/widgets/Topbar"

const stats = [
  {
    label: "Active Suppliers",
    value: "124",
    hint: "+4%",
    tone: "up" as const,
    icon: BarChart3,
    iconClass: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
  },
  {
    label: "Avg. Lead Time",
    value: "5.2 Days",
    hint: "-2d",
    tone: "down" as const,
    icon: Timer,
    iconClass: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
  },
  {
    label: "Reliability Index",
    value: "98.2%",
    hint: "High",
    tone: "up" as const,
    icon: ShieldCheck,
    iconClass: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
  },
  {
    label: "Q3 Expenditure",
    value: "$1.2M",
    hint: "",
    tone: "muted" as const,
    icon: FileText,
    iconClass: "bg-muted text-foreground",
  },
]

const toneClass = {
  up: "text-emerald-600",
  down: "text-rose-600",
  muted: "text-muted-foreground",
}

const tabs = ["All Suppliers", "Domestic", "International", "Under Review"]

type Reliability = "High" | "Stable" | "Critical"

const suppliers: {
  company: string
  location: string
  initials: string
  avatarClass: string
  contact: string
  email: string
  lead: string
  leadWarning?: boolean
  rating: number
  reliability: Reliability
  orders: number
  ordersTone: "brand" | "muted" | "danger"
}[] = [
  {
    company: "NexGen Solutions",
    location: "Austin, TX",
    initials: "NS",
    avatarClass: "bg-indigo-100 text-indigo-700",
    contact: "Sarah Jenkins",
    email: "s.jenkins@nexgen.io",
    lead: "3-5 Days",
    rating: 4.9,
    reliability: "High",
    orders: 12,
    ordersTone: "brand",
  },
  {
    company: "Apex Logistics",
    location: "Berlin, DE",
    initials: "AL",
    avatarClass: "bg-orange-100 text-orange-700",
    contact: "Markus Weber",
    email: "m.weber@apex-log.de",
    lead: "12-14 Days",
    rating: 4.2,
    reliability: "Stable",
    orders: 2,
    ordersTone: "muted",
  },
  {
    company: "Global Imports Ltd.",
    location: "Shenzhen, CN",
    initials: "GI",
    avatarClass: "bg-rose-100 text-rose-700",
    contact: "Li Wei",
    email: "wei.li@global-imp.cn",
    lead: "25+ Days",
    leadWarning: true,
    rating: 3.5,
    reliability: "Critical",
    orders: 45,
    ordersTone: "danger",
  },
  {
    company: "Quality Threads",
    location: "Mumbai, IN",
    initials: "QT",
    avatarClass: "bg-violet-100 text-violet-700",
    contact: "Raj Patel",
    email: "r.patel@qualitythreads.com",
    lead: "7-10 Days",
    rating: 4.7,
    reliability: "High",
    orders: 8,
    ordersTone: "brand",
  },
]

const reliabilityLabel: Record<Reliability, string> = {
  High: "text-emerald-600",
  Stable: "text-muted-foreground",
  Critical: "text-rose-600",
}

const ordersBadge = {
  brand: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400",
  muted: "bg-muted text-muted-foreground",
  danger: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400",
}

export default function SuppliersPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search suppliers..." label="Suppliers" />

      <main className="flex-1 space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Supplier Directory
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage global procurement and vendor performance metrics.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Download className="size-4" />
              Export CSV
            </Button>
            <Button asChild className="bg-indigo-600 text-white hover:bg-indigo-600/90">
              <Link href="/suppliers/register">
                <Plus className="size-4" />
                Register New Supplier
              </Link>
            </Button>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} size="sm">
                <CardContent className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div
                      className={cn(
                        "flex size-9 items-center justify-center rounded-lg",
                        stat.iconClass
                      )}
                    >
                      <Icon className="size-4" />
                    </div>
                    {stat.hint ? (
                      <span className={cn("text-xs font-medium", toneClass[stat.tone])}>
                        {stat.hint}
                      </span>
                    ) : null}
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-medium tracking-wide uppercase text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-semibold">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Directory table */}
        <Card className="py-0">
          <CardHeader className="items-center border-b px-6 py-3">
            <nav className="flex items-center gap-5 text-sm">
              {tabs.map((tab, i) => (
                <button
                  key={tab}
                  className={cn(
                    "relative py-1 font-medium transition-colors",
                    i === 0
                      ? "text-indigo-600 after:absolute after:-bottom-3 after:left-0 after:h-0.5 after:w-full after:bg-indigo-600"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab}
                </button>
              ))}
            </nav>
            <CardAction className="flex items-center gap-1 self-center">
              <Button variant="outline" size="icon-sm" aria-label="Filter">
                <ListFilter className="size-4" />
              </Button>
              <Button variant="outline" size="icon-sm" aria-label="Sort">
                <ArrowDownUp className="size-4" />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Company Name</TableHead>
                  <TableHead>Primary Contact</TableHead>
                  <TableHead>Lead Time</TableHead>
                  <TableHead>Reliability</TableHead>
                  <TableHead>Active Orders</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suppliers.map((s) => (
                  <TableRow key={s.company}>
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className={cn("text-xs font-semibold", s.avatarClass)}>
                            {s.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{s.company}</div>
                          <div className="text-xs text-muted-foreground">
                            {s.location}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{s.contact}</div>
                      <div className="text-xs text-muted-foreground">{s.email}</div>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1.5 text-sm">
                        {s.leadWarning ? (
                          <TriangleAlert className="size-4 text-rose-500" />
                        ) : (
                          <Clock className="size-4 text-muted-foreground" />
                        )}
                        {s.lead}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1.5 text-sm">
                        <Star className="size-4 fill-amber-400 text-amber-400" />
                        <span className="font-medium">{s.rating.toFixed(1)}</span>
                        <span className={cn("text-xs", reliabilityLabel[s.reliability])}>
                          ({s.reliability})
                        </span>
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn("border-transparent", ordersBadge[s.ordersTone])}>
                        {s.orders} Orders
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      <SupplierRowActions supplier={s.company} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 pb-5 pt-1">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-medium text-foreground">1 to 4</span> of{" "}
              <span className="font-medium text-foreground">124</span> suppliers
            </p>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm">
                Previous
              </Button>
              <Button size="sm" className="bg-indigo-600 text-white hover:bg-indigo-600/90">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </Card>

        {/* Bottom widgets */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Supplier Distribution</CardTitle>
              <span className="text-sm font-medium text-indigo-600">Global Reach</span>
            </CardHeader>
            <CardContent>
              <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-lg bg-muted">
                <div className="flex flex-col items-center gap-2">
                  <MapPin className="size-7 text-indigo-600" />
                  <span className="rounded-md bg-background px-2 py-1 text-xs font-medium shadow-sm ring-1 ring-border">
                    Chicago Hub (Primary)
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="justify-between bg-indigo-600 text-white ring-0">
            <CardHeader>
              <CardTitle className="text-white">Performance Guard</CardTitle>
              <CardDescription className="text-indigo-100">
                Suppliers at risk of SLA violations have increased by 12% this month.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-xs font-medium tracking-wide uppercase text-indigo-100">
                    SLA Compliance
                  </span>
                  <span className="font-semibold">88%</span>
                </div>
                <Progress
                  value={88}
                  className="bg-white/25 [&_[data-slot=progress-indicator]]:bg-white"
                />
              </div>
              <Button className="w-full bg-white text-indigo-700 hover:bg-white/90">
                Run Detailed Audit
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}