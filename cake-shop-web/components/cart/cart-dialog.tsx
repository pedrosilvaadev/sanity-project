"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrencyBRL } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";

export function CartDialog() {
  const { items, removeItem, updateQuantity, getTotal } = useCartStore((state) => state);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = getTotal();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="relative">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Cart
          {totalItems > 0 ? (
            <span className="absolute -right-2 -top-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
              {totalItems}
            </span>
          ) : null}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Seu carrinho</DialogTitle>
          <DialogDescription>Revise os itens antes do checkout</DialogDescription>
        </DialogHeader>

        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">Carrinho vazio.</p>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-[64px_1fr_auto] gap-3 rounded-md border border-border p-3">
                <div className="relative h-16 w-16 overflow-hidden rounded">
                  <Image
                    src={item.image ?? "/placeholder-cake.svg"}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{formatCurrencyBRL(item.price)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <Input
                      type="number"
                      min={1}
                      max={item.stock}
                      value={item.quantity}
                      onChange={(event) =>
                        updateQuantity(item.id, Number(event.target.value || 1))
                      }
                      className="h-8 w-20"
                    />
                    <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-right text-sm font-semibold">{formatCurrencyBRL(item.price * item.quantity)}</p>
              </div>
            ))}

            <div className="space-y-3 border-t border-border pt-4">
              <div className="flex items-center justify-between text-sm">
                <span>Total</span>
                <span className="text-lg font-bold">{formatCurrencyBRL(total)}</span>
              </div>
              <Button asChild className="w-full">
                <Link href="/checkout">Ir para checkout</Link>
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
