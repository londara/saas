export type ProductOption = { label: string; hint: string }
export type ProductSpec = { label: string; value: string }

export type Product = {
  slug: string
  series: string
  category: string
  name: string
  description: string
  price: string
  oldPrice?: string
  save?: string
  sku: string
  rating: number
  reviews: number
  image: string
  colorLabel: string
  colorName: string
  colors: string[]
  optionLabel: string
  options: ProductOption[]
  specs: ProductSpec[]
}

export function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

const list: Product[] = [
  {
    slug: "lunar-mechanical-keyboard",
    series: "Premium Series",
    category: "Mechanical Keyboards",
    name: "Lunar Mechanical Keyboard",
    description:
      "Elevate your typing experience with the Lunar Mechanical Keyboard. Precision-engineered with aerospace-grade aluminum and our custom whisper-quiet tactile switches. Designed for those who demand both peak performance and minimalist elegance in their workspace.",
    price: "$129.00",
    oldPrice: "$159.00",
    save: "18%",
    sku: "KB-2024-LUN",
    rating: 4.5,
    reviews: 128,
    image:
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=900&q=60",
    colorLabel: "Color",
    colorName: "Moonlight Silver",
    colors: ["#c7c9d1", "#1f2430", "#e9e6df"],
    optionLabel: "Switch Type",
    options: [
      { label: "Lunar Tactile", hint: "Quiet & Precise" },
      { label: "Stellar Linear", hint: "Smooth & Fast" },
    ],
    specs: [
      { label: "Form Factor", value: "75% Compact Layout" },
      { label: "Connectivity", value: "USB-C, Bluetooth 5.2, 2.4GHz" },
      { label: "Battery Life", value: "Up to 72 hours (RGB on)" },
      { label: "Keycaps", value: "PBT Double-shot Matte" },
      { label: "Switch Mount", value: "Hot-swappable 5-pin PCB" },
      { label: "Weight", value: "1.2 kg (2.6 lbs)" },
    ],
  },
  {
    slug: "core-performance-leggings",
    series: "Activewear",
    category: "Apparel",
    name: "Core Performance Leggings",
    description:
      "Seamless, moisture-wicking fabric engineered for peak athletic performance and all-day comfort.",
    price: "$75.00",
    sku: "AW-CORE-04",
    rating: 4.6,
    reviews: 42,
    image:
      "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=900&q=60",
    colorLabel: "Color",
    colorName: "Carbon",
    colors: ["#2b2f36", "#6b7280", "#9ca3af"],
    optionLabel: "Size",
    options: [
      { label: "Regular", hint: "Standard fit" },
      { label: "High Rise", hint: "Extra support" },
    ],
    specs: [
      { label: "Material", value: "Nylon / Elastane blend" },
      { label: "Fit", value: "High-rise compression" },
      { label: "Care", value: "Machine washable" },
      { label: "Waistband", value: "Hidden pocket" },
      { label: "Inseam", value: "28 in" },
      { label: "Weight", value: "210 g" },
    ],
  },
  {
    slug: "artisan-ceramic-mug",
    series: "Home & Decor",
    category: "Kitchenware",
    name: "Artisan Ceramic Mug",
    description:
      "Hand-thrown stoneware with a unique reactive glaze. Perfect for your morning ritual.",
    price: "$32.00",
    sku: "HM-MUG-CRM",
    rating: 4.8,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=60",
    colorLabel: "Glaze",
    colorName: "Speckled Cream",
    colors: ["#e9e6df", "#3b3f46", "#8a6d4b"],
    optionLabel: "Size",
    options: [
      { label: "350 ml", hint: "Standard" },
      { label: "450 ml", hint: "Grande" },
    ],
    specs: [
      { label: "Material", value: "Stoneware ceramic" },
      { label: "Capacity", value: "350 ml" },
      { label: "Finish", value: "Reactive glaze" },
      { label: "Microwave", value: "Safe" },
      { label: "Dishwasher", value: "Safe" },
      { label: "Weight", value: "380 g" },
    ],
  },
  {
    slug: "zen-audio-headphones",
    series: "Audio",
    category: "Electronics",
    name: "Zen Audio Headphones",
    description:
      "Experience silence in high fidelity with advanced active noise-cancelling technology.",
    price: "$249.00",
    sku: "AU-ZEN-01",
    rating: 4.7,
    reviews: 210,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=60",
    colorLabel: "Color",
    colorName: "Matte Black",
    colors: ["#1f2430", "#c7c9d1", "#3b3f46"],
    optionLabel: "Mode",
    options: [
      { label: "ANC", hint: "Noise cancelling" },
      { label: "Transparency", hint: "Ambient aware" },
    ],
    specs: [
      { label: "Driver", value: "40mm dynamic" },
      { label: "Battery Life", value: "Up to 30 hours" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Charging", value: "USB-C fast charge" },
      { label: "Weight", value: "250 g" },
      { label: "Warranty", value: "2-Year Limited" },
    ],
  },
  {
    slug: "smart-hydrate-bottle",
    series: "Lifestyle",
    category: "Accessories",
    name: "Smart Hydrate Bottle",
    description:
      "Track your hydration goals with integrated sync and temperature sensing.",
    price: "$45.00",
    sku: "LIF-BOT-SKB",
    rating: 4.4,
    reviews: 61,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=60",
    colorLabel: "Color",
    colorName: "Sky Blue",
    colors: ["#8fb7d6", "#1f2430", "#e9e6df"],
    optionLabel: "Size",
    options: [
      { label: "500 ml", hint: "Compact" },
      { label: "750 ml", hint: "Large" },
    ],
    specs: [
      { label: "Material", value: "Stainless steel" },
      { label: "Insulation", value: "Double-wall vacuum" },
      { label: "Capacity", value: "500 ml" },
      { label: "Battery", value: "30-day rechargeable" },
      { label: "Sensor", value: "Temperature + sync" },
      { label: "Weight", value: "340 g" },
    ],
  },
  {
    slug: "core-watch-series-5",
    series: "Wearables",
    category: "Electronics",
    name: "Core Watch Series 5",
    description: "Advanced health tracking with a refined titanium finish.",
    price: "$299.00",
    sku: "EL-CW-05",
    rating: 4.5,
    reviews: 128,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=60",
    colorLabel: "Band",
    colorName: "Graphite",
    colors: ["#2b2f36", "#c7c9d1", "#8a6d4b"],
    optionLabel: "Case Size",
    options: [
      { label: "42 mm", hint: "Standard" },
      { label: "46 mm", hint: "Large" },
    ],
    specs: [
      { label: "Display", value: '1.9" AMOLED' },
      { label: "Battery Life", value: "Up to 5 days" },
      { label: "Water Resistance", value: "5 ATM" },
      { label: "Sensors", value: "HR, SpO2, GPS" },
      { label: "Connectivity", value: "Bluetooth 5.2" },
      { label: "Weight", value: "38 g" },
    ],
  },
  {
    slug: "executive-leather-tote",
    series: "Apparel",
    category: "Bags",
    name: "Executive Leather Tote",
    description: "Full-grain leather craftsmanship for the modern commute.",
    price: "$185.00",
    sku: "AP-TOTE-01",
    rating: 4.9,
    reviews: 42,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=60",
    colorLabel: "Color",
    colorName: "Cognac",
    colors: ["#8a6d4b", "#1f2430", "#3b3f46"],
    optionLabel: "Size",
    options: [
      { label: "Medium", hint: "Everyday" },
      { label: "Large", hint: "Travel" },
    ],
    specs: [
      { label: "Material", value: "Full-grain leather" },
      { label: "Laptop Fit", value: 'Up to 15"' },
      { label: "Closure", value: "Magnetic snap" },
      { label: "Lining", value: "Cotton twill" },
      { label: "Pockets", value: "3 interior" },
      { label: "Weight", value: "900 g" },
    ],
  },
  {
    slug: "ambient-sphere-lamp",
    series: "Home & Decor",
    category: "Lighting",
    name: "Ambient Sphere Lamp",
    description: "Warm, dimmable ambient lighting for any space.",
    price: "$120.00",
    sku: "HD-LAMP-02",
    rating: 4.6,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=60",
    colorLabel: "Finish",
    colorName: "Amber",
    colors: ["#e0a458", "#1f2430", "#e9e6df"],
    optionLabel: "Brightness",
    options: [
      { label: "Warm", hint: "2700K" },
      { label: "Daylight", hint: "5000K" },
    ],
    specs: [
      { label: "Bulb", value: "LED integrated" },
      { label: "Brightness", value: "Up to 800 lm" },
      { label: "Dimming", value: "Touch control" },
      { label: "Power", value: "USB-C" },
      { label: "Material", value: "Frosted glass" },
      { label: "Weight", value: "700 g" },
    ],
  },
  {
    slug: "sonic-pro-headphones",
    series: "Audio",
    category: "Electronics",
    name: "Sonic Pro Headphones",
    description: "Studio-grade sound with adaptive noise cancellation.",
    price: "$349.00",
    sku: "EL-SONIC-PRO",
    rating: 4.9,
    reviews: 256,
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=60",
    colorLabel: "Color",
    colorName: "Silver",
    colors: ["#c7c9d1", "#1f2430", "#3b3f46"],
    optionLabel: "Mode",
    options: [
      { label: "Studio", hint: "Flat response" },
      { label: "Bass+", hint: "Enhanced lows" },
    ],
    specs: [
      { label: "Driver", value: "50mm" },
      { label: "Battery Life", value: "Up to 40 hours" },
      { label: "Connectivity", value: "Bluetooth 5.3 + wired" },
      { label: "ANC", value: "Adaptive" },
      { label: "Weight", value: "280 g" },
      { label: "Warranty", value: "2-Year Limited" },
    ],
  },
]

export const products: Record<string, Product> = Object.fromEntries(
  list.map((p) => [p.slug, p])
)

export function getProduct(slug: string): Product | undefined {
  return products[slug]
}