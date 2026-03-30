import { z } from "zod";

export const orderPayloadSchema = z.object({
  customer: z.object({
    name: z.string().trim().min(2),
    phone: z.string().trim().min(8),
    email: z.string().trim().email().optional()
  }),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().min(1),
        price: z.number().nonnegative()
      })
    )
    .min(1),
  total: z.number().nonnegative()
});

export type OrderPayloadInput = z.infer<typeof orderPayloadSchema>;
