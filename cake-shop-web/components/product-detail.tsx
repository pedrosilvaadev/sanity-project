"use client";

import { useState } from "react";
import Image from "next/image";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { QuantitySelector } from "@/components/quantity-selector";
import { formatCurrencyBRL } from "@/lib/format";
import type { Product } from "@/types";

type ProductDetailProps = {
  product: Product;
};

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const outOfStock = product.stock <= 0 || !product.available;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-3">
        <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted">
          <Image
            src={product.images[0] ?? "/placeholder-cake.svg"}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {product.images.slice(0, 4).map((image) => (
            <div key={image} className="relative aspect-square overflow-hidden rounded-md border border-border bg-muted">
              <Image src={image} alt={product.name} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-2xl font-bold text-primary">{formatCurrencyBRL(product.price)}</p>
          <p className="text-muted-foreground">{product.description}</p>
        </div>

        {outOfStock ? (
          <p className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">Out of stock</p>
        ) : (
          <>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Estoque: {product.stock}</p>
              <QuantitySelector value={quantity} max={product.stock} onChange={setQuantity} />
            </div>
            <AddToCartButton product={product} quantity={quantity} className="w-full md:w-auto" />
          </>
        )}
      </div>
    </div>
  );
}
