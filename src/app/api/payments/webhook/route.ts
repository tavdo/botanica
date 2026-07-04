import { NextRequest, NextResponse } from "next/server";
import { updateOrder } from "@/lib/store";
import { getPaymentProvider } from "@/lib/payments/provider";

export async function POST(request: NextRequest) {
  try {
    const signature = request.headers.get("x-payment-signature") || "";
    const payload = await request.text();

    const provider = getPaymentProvider();
    const webhookData = await provider.verifyWebhook(payload, signature);

    if (!webhookData) {
      return NextResponse.json(
        { error: "Invalid webhook payload" },
        { status: 400 }
      );
    }

    if (webhookData.status === "paid") {
      await updateOrder(webhookData.orderId, {
        status: "paid",
        payment_status: "paid",
      });
    } else if (webhookData.status === "failed") {
      await updateOrder(webhookData.orderId, {
        payment_status: "failed",
      });
    } else if (webhookData.status === "refunded") {
      await updateOrder(webhookData.orderId, {
        status: "cancelled",
        payment_status: "refunded",
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
