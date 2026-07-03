import type {
  CreatePaymentParams,
  CreatePaymentResult,
  PaymentProvider,
  WebhookPayload,
} from "./types";

export class MockPaymentProvider implements PaymentProvider {
  name = "mock";

  async createPayment(params: CreatePaymentParams): Promise<CreatePaymentResult> {
    const paymentId = `mock_${params.orderId}_${Date.now()}`;
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const redirectUrl = `${baseUrl}/payment/mock?payment_id=${paymentId}&order_id=${params.orderId}&amount=${params.amount}`;

    return {
      paymentId,
      redirectUrl,
      status: "pending",
    };
  }

  async verifyWebhook(payload: string, signature: string): Promise<WebhookPayload | null> {
    void signature;
    try {
      const data = JSON.parse(payload) as WebhookPayload;
      if (!data.paymentId || !data.orderId || !data.status) {
        return null;
      }
      return data;
    } catch {
      return null;
    }
  }
}
