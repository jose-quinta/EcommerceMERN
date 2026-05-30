import { Request, Response } from "express";
import StripeService from "../services/stripe.service";
import OrderService from "../services/order.service";
import OrderItemService from "../services/orderitem.service";
import SubCategoryItem from "../models/subcategoryitem.model";
import AppError from "../errors/app.error";

const stripeService = new StripeService();
const orderService = new OrderService();
const orderItemService = new OrderItemService();

export const createCheckoutSession = async (req: Request, res: Response) => {
  const { orderId } = req.body;

  if (!orderId) {
    throw new AppError("orderId is required", 400);
  }

  const order = await orderService.getOrderById(orderId);
  if (!order) {
    throw new AppError("Order not found", 404);
  }

  const items = [
    {
      name: `Order #${order.id}`,
      price: Number(order.totalAmount),
      quantity: 1,
    },
  ];

  const session = await stripeService.createCheckoutSession(order.id, items);
  res.json(session);
};

export const handleWebhook = async (req: Request, res: Response) => {
  const signature = req.headers["stripe-signature"] as string;

  if (!signature) {
    throw new AppError("Missing stripe-signature header", 400);
  }

  const rawBody = (req as any).rawBody;

  if (!rawBody) {
    throw new AppError("Missing raw body", 400);
  }

  const result = await stripeService.handleWebhook(rawBody, signature);

  if (result.event === "checkout.session.completed" && result.orderId) {
    await orderService.updateStatus(result.orderId, "processing");
  }

  res.json({ received: true });
};

export const confirmPayment = async (req: Request, res: Response) => {
  const { sessionId } = req.body;

  if (!sessionId) {
    throw new AppError("sessionId is required", 400);
  }

  const { default: Stripe } = await import("stripe");
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");
  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.payment_status === "paid") {
    const orderId = Number(session.metadata?.orderId);
    if (orderId) {
      await orderService.updateStatus(orderId, "processing");

      const items = await orderItemService.getOrderItemsByOrderId(orderId);
      for (const item of items) {
        const product = await SubCategoryItem.findByPk(item.productId);
        if (product) {
          const newStock = Math.max(0, product.stock - item.quantity);
          await product.update({ stock: newStock });
        }
      }
    }
    res.json({ confirmed: true, orderId });
  } else {
    throw new AppError("Payment not completed", 400);
  }
};

export const config = async (_req: Request, res: Response) => {
  res.json({ publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || "" });
};
