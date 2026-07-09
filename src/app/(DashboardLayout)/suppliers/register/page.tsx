"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Building2,
  ChevronRight,
  Gauge,
  MapPin,
  Star,
  UserRound,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionCardHeader } from "@/components/dashboard/section-card-header"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"

const carriers = ["DHL Global", "FedEx", "UPS Supply Chain"]

export default function RegisterSupplierPage() {
  const [carrier, setCarrier] = useState("UPS Supply Chain")
  const [leadTime, setLeadTime] = useState(14)
  const [rating, setRating] = useState(3)

  return (
    <main className="flex-1 space-y-6 p-6">
      {/* Breadcrumb + header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1 text-sm text-muted-foreground">
            <Link href="/suppliers" className="hover:text-foreground">
              Suppliers
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="font-medium text-indigo-600">Register New</span>
          </nav>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Register New Supplier
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/suppliers">Cancel</Link>
          </Button>
          <Button
            className="bg-indigo-600 text-white hover:bg-indigo-600/90"
            onClick={() => alert("Supplier registered")}
          >
            Register Supplier
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Company Information */}
          <Card>
            <SectionCardHeader
              icon={Building2}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="Company Information"
            />
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="company">Company Name</Label>
                <Input id="company" placeholder="e.g. Acme Logistics Group" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="website">Website</Label>
                <Input id="website" placeholder="https://www.example.com" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="tax">Tax ID / VAT Number</Label>
                <Input id="tax" placeholder="VAT-12345678" />
              </div>
              <div className="space-y-1.5">
                <Label>Business Category</Label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="logistics">Logistics</SelectItem>
                    <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="apparel">Apparel</SelectItem>
                    <SelectItem value="services">Services</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Primary Contact */}
          <Card>
            <SectionCardHeader
              icon={UserRound}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="Primary Contact"
            />
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="fullname">Full Name</Label>
                <Input id="fullname" placeholder="John Doe" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="jobtitle">Job Title</Label>
                <Input id="jobtitle" placeholder="Account Manager" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cemail">Email Address</Label>
                <Input id="cemail" type="email" placeholder="john.doe@company.com" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cphone">Phone Number</Label>
                <Input id="cphone" placeholder="+1 (555) 000-0000" />
              </div>
            </CardContent>
          </Card>

          {/* Address & Logistics */}
          <Card>
            <SectionCardHeader
              icon={MapPin}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="Address & Logistics"
            />
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="street">Street Address</Label>
                  <Input id="street" placeholder="123 Industrial Way, Suite 400" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="Chicago" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label htmlFor="country">Country</Label>
                  <Input id="country" placeholder="United States" />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label>Preferred Shipping Carrier</Label>
                  <RadioGroup
                    value={carrier}
                    onValueChange={setCarrier}
                    className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                  >
                    {carriers.map((c) => (
                      <Label
                        key={c}
                        htmlFor={c}
                        className={cn(
                          "flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm font-medium transition-colors",
                          carrier === c
                            ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"
                            : "border-border hover:bg-muted"
                        )}
                      >
                        <RadioGroupItem value={c} id={c} />
                        {c}
                      </Label>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance & Terms */}
          <Card>
            <SectionCardHeader
              icon={Gauge}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              title="Performance & Terms"
            />
            <CardContent className="grid gap-6 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Lead Time Estimation (Days)</Label>
                <div className="flex items-center gap-3">
                  <Slider
                    value={[leadTime]}
                    onValueChange={(v) => setLeadTime(v[0])}
                    min={1}
                    max={60}
                    step={1}
                    className="[&_[data-slot=slider-range]]:bg-indigo-600 [&_[data-slot=slider-thumb]]:border-indigo-600"
                  />
                  <span className="flex size-12 shrink-0 flex-col items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold leading-tight text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                    <span className="text-sm">{leadTime}</span>
                    Days
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Initial Reliability Rating</Label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      aria-label={`${star} star${star > 1 ? "s" : ""}`}
                      onClick={() => setRating(star)}
                    >
                      <Star
                        className={cn(
                          "size-5 transition-colors",
                          star <= rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground/40"
                        )}
                      />
                    </button>
                  ))}
                  <span className="ml-1 text-xs text-muted-foreground">
                    {rating}/5 Base
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Payment Terms</Label>
                <Select defaultValue="net30">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="prepaid">Prepaid</SelectItem>
                    <SelectItem value="net15">Net 15</SelectItem>
                    <SelectItem value="net30">Net 30</SelectItem>
                    <SelectItem value="net60">Net 60</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <Card className="overflow-hidden py-0">
            <div
              className="relative flex h-40 items-end bg-cover bg-center p-4"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(49,46,129,0.85), rgba(49,46,129,0.1)), url('https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=60')",
              }}
            >
              <p className="text-sm font-medium text-white">
                Join our verified network of global trade partners.
              </p>
            </div>
            <CardContent className="space-y-2 pb-6">
              <h3 className="font-heading font-semibold text-indigo-600">
                Verification Tip
              </h3>
              <p className="text-sm text-muted-foreground">
                Ensure Tax IDs match official records to avoid payment processing
                delays in the automated ledger system.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Compliance verification */}
      <Label className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-4 text-sm font-normal text-muted-foreground">
        <Checkbox className="mt-0.5" />
        <span>
          I verify that all company documentation has been reviewed and complies
          with the StoreControl international procurement standards. This
          registration will trigger an automatic KYC (Know Your Customer)
          background check.
        </span>
      </Label>
    </main>
  )
}
