import { MockPaymentProvider } from "./mock-provider";
import type {
  CreatePaymentParams,
  CreatePaymentResult,
  PaymentProvider,
  WebhookPayload,
} from "./types";

/* eslint-disable @typescript-eslint/no-unused-vars */

class TbcPaymentProvider implements PaymentProvider {
  name = "tbc";

  async createPayment(params: CreatePaymentParams): Promise<CreatePaymentResult> {
    throw new Error("TBC E-Commerce provider not yet configured. Set credentials in env.");
  }

  async verifyWebhook(payload: string, signature: string): Promise<WebhookPayload | null> {
    throw new Error("TBC E-Commerce provider not yet configured.");
  }
}

class BogPaymentProvider implements PaymentProvider {
  name = "bog";

  async createPayment(params: CreatePaymentParams): Promise<CreatePaymentResult> {
    throw new Error("BOG iPay provider not yet configured. Set credentials in env.");
  }

  async verifyWebhook(payload: string, signature: string): Promise<WebhookPayload | null> {
    throw new Error("BOG iPay provider not yet configured.");
  }
}

class FlittPaymentProvider implements PaymentProvider {
  name = "flitt";

  async createPayment(params: CreatePaymentParams): Promise<CreatePaymentResult> {
    throw new Error("Flitt provider not yet configured. Set credentials in env.");
  }

  async verifyWebhook(payload: string, signature: string): Promise<WebhookPayload | null> {
    throw new Error("Flitt provider not yet configured.");
  }
}

/* eslint-enable @typescript-eslint/no-unused-vars */

export function getPaymentProvider(): PaymentProvider {
  const provider = process.env.PAYMENT_PROVIDER || "mock";

  switch (provider) {
    case "tbc":
      return new TbcPaymentProvider();
    case "bog":
      return new BogPaymentProvider();
    case "flitt":
      return new FlittPaymentProvider();
    case "mock":
    default:
      return new MockPaymentProvider();
  }
}
