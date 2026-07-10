export type OrderItem = { name: string; sku: string; qty: number; price: number }
export type OrderStatus = "Pending" | "Shipped" | "Delivered"

export type Order = {
  id: string
  slug: string
  customer: string
  email: string
  phone: string
  initials: string
  avatarClass: string
  date: string
  method: string
  status: OrderStatus
  action: string
  supplierId: string
  shipping: { address: string; city: string; zip: string; method: string }
  items: OrderItem[]
}

export const SHIPPING_FEE = 12.5
export const TAX_RATE = 0.08

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" })

export function orderTotals(order: Order) {
  const subtotal = order.items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const tax = subtotal * TAX_RATE
  return { subtotal, shipping: SHIPPING_FEE, tax, total: subtotal + SHIPPING_FEE + tax }
}

export const statusStyle: Record<OrderStatus, string> = {
  Pending: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  Shipped: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400",
  Delivered: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
}

const list: Order[] = [
  {
    id: "#ORD-9421",
    slug: "ORD-9421",
    customer: "Jane Doe",
    email: "jane.doe@example.com",
    phone: "+1 (415) 555-0132",
    initials: "JD",
    avatarClass: "bg-violet-100 text-violet-700",
    date: "Oct 24, 2023",
    method: "Visa •••• 4242",
    status: "Pending",
    action: "View Details",
    supplierId: "SUP-8842",
    shipping: {
      address: "128 Market St, Suite 300",
      city: "San Francisco",
      zip: "94103",
      method: "Standard Ground (3-4 days)",
    },
    items: [
      { name: "Pro-Logic Mechanical Keyboard", sku: "KB-992-BLK", qty: 1, price: 189 },
      { name: "ErgoMouse Wireless G2", sku: "MS-411-SLV", qty: 2, price: 65 },
    ],
  },
  {
    id: "#ORD-9420",
    slug: "ORD-9420",
    customer: "Marcus Smith",
    email: "msmith@email.com",
    phone: "+1 (212) 555-0177",
    initials: "MS",
    avatarClass: "bg-indigo-100 text-indigo-700",
    date: "Oct 23, 2023",
    method: "PayPal (msmith@email.com)",
    status: "Shipped",
    action: "Track Parcel",
    supplierId: "SUP-3310",
    shipping: {
      address: "55 Hudson Yards",
      city: "New York",
      zip: "10001",
      method: "Express (1-2 days)",
    },
    items: [
      { name: "Sonic Pro Headphones", sku: "EL-SONIC-PRO", qty: 1, price: 349 },
      { name: "Smart Hydrate Bottle", sku: "LIF-BOT-SKB", qty: 2, price: 45 },
    ],
  },
  {
    id: "#ORD-9419",
    slug: "ORD-9419",
    customer: "Anita Lee",
    email: "anita.lee@example.com",
    phone: "+1 (312) 555-0143",
    initials: "AL",
    avatarClass: "bg-orange-100 text-orange-700",
    date: "Oct 23, 2023",
    method: "Apple Pay",
    status: "Delivered",
    action: "View Invoice",
    supplierId: "SUP-8842",
    shipping: {
      address: "233 S Wacker Dr",
      city: "Chicago",
      zip: "60606",
      method: "Standard Ground (3-4 days)",
    },
    items: [
      { name: "Artisan Ceramic Mug", sku: "HM-MUG-CRM", qty: 2, price: 24 },
      { name: "Ambient Sphere Lamp", sku: "HD-LAMP-02", qty: 1, price: 120 },
    ],
  },
  {
    id: "#ORD-9418",
    slug: "ORD-9418",
    customer: "Gregory King",
    email: "g.king@example.com",
    phone: "+1 (206) 555-0190",
    initials: "GK",
    avatarClass: "bg-slate-200 text-slate-700",
    date: "Oct 22, 2023",
    method: "Mastercard •••• 9876",
    status: "Delivered",
    action: "View Invoice",
    supplierId: "SUP-1290",
    shipping: {
      address: "400 Broad St",
      city: "Seattle",
      zip: "98109",
      method: "Standard Ground (3-4 days)",
    },
    items: [
      { name: "Core Watch Series 5", sku: "EL-CW-05", qty: 1, price: 299 },
      { name: "Executive Leather Tote", sku: "AP-TOTE-01", qty: 1, price: 185 },
    ],
  },
]

export const orders = list

export function getOrder(slug: string): Order | undefined {
  return list.find((o) => o.slug === slug)
}