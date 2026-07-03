import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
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

    // TODO: Implement proper signature verification for production providers
    // TBC: verify using TBC public key
    // BOG: verify using BOG webhook secret
    // Flitt: verify using Flitt signature header

    const supabase = createAdminClient();

    if (webhookData.status === "paid") {
      await supabase
        .from("orders")
        .update({
          status: "paid",
          payment_status: "paid",
        })
        .eq("id", webhookData.orderId);
    } else if (webhookData.status === "failed") {
      await supabase
        .from("orders")
        .update({
          payment_status: "failed",
        })
        .eq("id", webhookData.orderId);
    } else if (webhookData.status === "refunded") {
      await supabase
        .from("orders")
        .update({
          status: "cancelled",
          payment_status: "refunded",
        })
        .eq("id", webhookData.orderId);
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
