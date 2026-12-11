import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductDetail } from "@/components/ProductDetail";
import { getProduct, getProductById, products, type Product } from "@/lib/products";

export function generateStaticParams() {
  return products
    .filter((product) => !product.custom)
    .map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Servicio — MarketNexa" };
  return {
    title: `${product.title.es} — MarketNexa`,
    description: product.description.es.slice(0, 155),
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product || product.custom) notFound();

  const related = product.related
    .map((id) => getProductById(id))
    .filter((item): item is Product => Boolean(item) && !item?.custom)
    .slice(0, 3);

  return <ProductDetail product={product} related={related} />;
}
