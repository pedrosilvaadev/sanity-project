"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { formatCurrencyBRL } from "@/lib/format";
import { checkoutSchema, type CheckoutInput } from "@/schemas/checkout.schema";
import { createOrder } from "@/services/order.service";
import { useCartStore } from "@/store/cart-store";

export default function CheckoutPage() {
  const { items, clearCart, getTotal } = useCartStore((state) => state);
  const total = getTotal();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: ""
    }
  });

  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const handleSubmit = form.handleSubmit(async (values) => {
    if (items.length === 0) {
      toast.error("Seu carrinho esta vazio");
      return;
    }

    setIsSubmitting(true);

    try {
      await createOrder({
        customer: values,
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        total
      });

      clearCart();
      toast.success("Pedido criado com sucesso");
      form.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao criar pedido");
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <Card>
        <CardHeader>
          <CardTitle>Checkout</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome</FormLabel>
                    <FormControl>
                      <Input placeholder="Seu nome" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefone</FormLabel>
                    <FormControl>
                      <Input placeholder="(11) 99999-9999" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email (opcional)</FormLabel>
                    <FormControl>
                      <Input placeholder="voce@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isSubmitting || items.length === 0} className="w-full">
                {isSubmitting ? "Enviando pedido..." : "Finalizar pedido"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resumo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {items.length === 0 ? (
            <>
              <p className="text-sm text-muted-foreground">Seu carrinho esta vazio.</p>
              <Button asChild variant="outline" className="w-full">
                <Link href="/">Voltar para produtos</Link>
              </Button>
            </>
          ) : (
            <>
              {items.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-4 border-b border-border pb-3 text-sm">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-muted-foreground">Qtd: {item.quantity}</p>
                  </div>
                  <p className="font-semibold">{formatCurrencyBRL(item.price * item.quantity)}</p>
                </div>
              ))}
              <div className="space-y-1 pt-2">
                <p className="text-sm text-muted-foreground">Itens: {itemCount}</p>
                <p className="text-xl font-bold">Total: {formatCurrencyBRL(total)}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
