export interface GatewayOrderInput {
  subtotal: number;
  shipping: number;
  itemCount: number;
}

export interface PaymentGateway {
  createOrder(input: GatewayOrderInput): Promise<{ orderId: string }>;
}

function randomSegment(): string {
  return crypto.randomUUID().replaceAll("-", "").slice(0, 6).toUpperCase();
}

export class SimulatedPaymentGateway implements PaymentGateway {
  async createOrder(): Promise<{ orderId: string }> {
    const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
    return { orderId: `SP-${date}-${randomSegment()}` };
  }
}

export const paymentGateway: PaymentGateway = new SimulatedPaymentGateway();
