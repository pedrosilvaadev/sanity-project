import { z } from "zod";

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Nome obrigatorio"),
  phone: z.string().trim().min(8, "Telefone obrigatorio"),
  email: z
    .string()
    .trim()
    .email("Email invalido")
    .optional()
    .or(z.literal(""))
    .transform((value) => value || undefined)
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
