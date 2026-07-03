import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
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

    const supabase = createAdminClient();

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        customer_name: customerName,
        phone,
        address,
        delivery_date: deliveryDate,
        items,
        delivery_fee: deliveryFee,
        total_price: totalPrice,
        status: "pending_payment",
        payment_status: "pending",
        note,
      })
      .select()
      .single();

    if (orderError || !order) {
      console.error("Order creation error:", orderError);
      return NextResponse.json(
        { error: "შეკვეთის შექმნა ვერ მოხერხდა" },
        { status: 500 }
      );
    }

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

    await supabase
      .from("orders")
      .update({ payment_id: payment.paymentId })
      .eq("id", order.id);

    return NextResponse.json({
      orderId: order.id,
      redirectUrl: payment.redirectUrl,
    });
  } catch (error) {
    console.error("Order API error:", error);
    return NextResponse.json(
      { error: "სერვერის შეცდომა" },
      { status: 500 }
    );
  }
}
