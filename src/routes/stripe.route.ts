import { Router } from "express";
import { createCheckoutSession, handleWebhook, confirmPayment, config } from "../controllers/stripe.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/config", config);
router.post("/create-checkout-session", authenticate, createCheckoutSession);
router.post("/confirm-payment", authenticate, confirmPayment);
router.post("/webhook", handleWebhook);

export default router;
