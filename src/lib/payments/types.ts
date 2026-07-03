export interface CreatePaymentParams {
  orderId: string;
  amount: number;
  currency: string;
  description: string;
  customerEmail?: string;
  returnUrl: string;
  callbackUrl: string;
}

export interface CreatePaymentResult {
  paymentId: string;
  redirectUrl: string;
  status: "pending" | "processing";
}

export interface WebhookPayload {
  paymentId: string;
  orderId: string;
  status: "paid" | "failed" | "refunded";
  amount: number;
  signature?: string;
}

export interface PaymentProvider {
  name: string;
  createPayment(params: CreatePaymentParams): Promise<CreatePaymentResult>;
  verifyWebhook(payload: string, signature: string): Promise<WebhookPayload | null>;
}
