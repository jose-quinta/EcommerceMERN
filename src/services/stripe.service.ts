import Stripe from "stripe";
import { STRIPE_SECRET_KEY, FRONTEND_URL } from "../bootstrap";

const stripe = new Stripe(STRIPE_SECRET_KEY);

interface LineItem {
  name: string;
  price: number;
  quantity: number;
}

export default class StripeService {
  async createCheckoutSession(
    orderId: number,
    items: LineItem[],
    customerEmail?: string
  ): Promise<{ sessionId: string; url: string }> {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: customerEmail,
      line_items: items.map(item => ({
        price_data: {
          currency: "usd",
          product_data: { name: item.name },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      metadata: { orderId: String(orderId) },
      success_url: `${FRONTEND_URL}/stripe/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${FRONTEND_URL}/stripe/cancel`,
    });

    return { sessionId: session.id, url: session.url! };
  }

  async handleWebhook(
    rawBody: string,
    signature: string
  ): Promise<{ event: string; orderId?: number }> {
    const { STRIPE_WEBHOOK_SECRET } = await import("../bootstrap");

    const event = stripe.webhooks.constructEvent(rawBody, signature, STRIPE_WEBHOOK_SECRET);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderId = Number(session.metadata?.orderId);
      return { event: "checkout.session.completed", orderId };
    }

    return { event: event.type };
  }
}
