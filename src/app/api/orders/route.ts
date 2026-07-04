import { NextRequest, NextResponse } from "next/server";
import { createOrder, updateOrder } from "@/lib/store";
import { getPaymentProvider } from "@/lib/payments/provider";
import type { CartItem } from "@/types/database";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerName,
      phone,
      address,
      deliveryDate,
      items,
      deliveryFee,
      totalPrice,
      note,
    } = body as {
      customerName: string;
      phone: string;
      address: string;
      deliveryDate: string;
      items: CartItem[];
      deliveryFee: number;
      totalPrice: number;
      note: string | null;
    };

    if (!customerName || !phone || !address || !deliveryDate || !items?.length) {
      return NextResponse.json(
        { error: "აუცილებელი ველები არ არის შევსებული" },
        { status: 400 }
      );
    }

    const order = await createOrder({
      customer_name: customerName,
      phone,
      address,
      delivery_date: deliveryDate,
      items,
      delivery_fee: deliveryFee,
      total_price: totalPrice,
      status: "pending_payment",
      payment_id: null,
      payment_status: "pending",
      note,
    });

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const provider = getPaymentProvider();

    const payment = await provider.createPayment({
      orderId: order.id,
      amount: totalPrice,
      currency: "GEL",
      description: `Botanica Flowers — შეკვეთა #${order.id.slice(0, 8)}`,
      returnUrl: `${baseUrl}/order-confirmation/${order.id}`,
      callbackUrl: `${baseUrl}/api/payments/webhook`,
    });

    await updateOrder(order.id, { payment_id: payment.paymentId });

    return NextResponse.json({
      orderId: order.id,
      redirectUrl: payment.redirectUrl,
    });
  } catch (error) {
    console.error("Order API error:", error);
    return NextResponse.json({ error: "სერვერის შეცდომა" }, { status: 500 });
  }
}
