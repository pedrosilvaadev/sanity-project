import { NextResponse } from "next/server";
import { orderPayloadSchema } from "@/schemas/order-payload.schema";
import { sanityWriteClient } from "@/lib/sanity.client";

export async function POST(request: Request) {
  try {
    if (!process.env.SANITY_API_WRITE_TOKEN) {
      return NextResponse.json({ error: "Missing SANITY_API_WRITE_TOKEN" }, { status: 500 });
    }

    const body = await request.json();
    const parsed = orderPayloadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid order payload" }, { status: 400 });
    }

    const payload = parsed.data;
    const calculatedTotal = payload.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (Math.abs(calculatedTotal - payload.total) > 0.01) {
      return NextResponse.json({ error: "Total mismatch" }, { status: 400 });
    }

    const customerDoc = await sanityWriteClient.create({
      _type: "customer",
      name: payload.customer.name,
      phone: payload.customer.phone,
      email: payload.customer.email
    });

    const orderDoc = await sanityWriteClient.create({
      _type: "order",
      customer: {
        _type: "reference",
        _ref: customerDoc._id
      },
      items: payload.items.map((item) => ({
        _type: "object",
        product: {
          _type: "reference",
          _ref: item.productId
        },
        quantity: item.quantity,
        price: item.price
      })),
      total: payload.total,
      status: "pending",
      createdAt: new Date().toISOString()
    });

    return NextResponse.json({ orderId: orderDoc._id }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to create order"
      },
      { status: 500 }
    );
  }
}
