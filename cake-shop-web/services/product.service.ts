import { sanityClient } from "@/lib/sanity.client";
import { PRODUCT_BY_SLUG_QUERY, PRODUCTS_QUERY } from "@/lib/queries";
import type { Product } from "@/types";

export async function getProducts(): Promise<Product[]> {
  return sanityClient.fetch<Product[]>(PRODUCTS_QUERY, {}, { next: { revalidate: 60 } });
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return sanityClient.fetch<Product | null>(
    PRODUCT_BY_SLUG_QUERY,
    { slug },
    { next: { revalidate: 60 } }
  );
}
