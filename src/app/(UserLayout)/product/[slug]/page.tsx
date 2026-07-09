import { notFound } from "next/navigation"

import { getProduct } from "@/lib/products"
import { ProductDetail } from "@/components/store/product-detail"

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) {
    notFound()
  }

  return <ProductDetail product={product} />
}