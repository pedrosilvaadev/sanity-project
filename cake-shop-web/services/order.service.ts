import type { CreateOrderPayload } from "@/types";

export async function createOrder(payload: CreateOrderPayload) {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const body = (await response.json()) as { error?: string };
    throw new Error(body.error ?? "Falha ao criar pedido");
  }

  return (await response.json()) as { orderId: string };
}
