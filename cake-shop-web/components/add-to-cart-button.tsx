"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types";

type AddToCartButtonProps = {
  product: Product;
  quantity?: number;
  className?: string;
};

export function AddToCartButton({ product, quantity = 1, className }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  const outOfStock = product.stock <= 0 || !product.available;

  const handleClick = () => {
    addItem(product, quantity);
    toast.success("Produto adicionado ao carrinho");
  };

  return (
    <Button onClick={handleClick} disabled={outOfStock} className={className}>
      {outOfStock ? "Out of stock" : "Add to cart"}
    </Button>
  );
}
