import { Router } from "express";
import { getPayments, getPaymentById, getPaymentsByOrderId, createPayment, updatePayment, updatePaymentStatus, deletePayment } from "../controllers/payment.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import PaymentCreateSchema, { PaymentUpdateSchema } from "../schemas/payment.schema.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.get("/", apiRateLimit, authenticate, requireRole("admin"), getPayments);
router.get("/:id", apiRateLimit, authenticate, getPaymentById);
router.get("/order/:orderId", apiRateLimit, authenticate, getPaymentsByOrderId);
router.post("/", authenticate, validateBody(PaymentCreateSchema), createPayment);
router.put("/:id", authenticate, validateBody(PaymentUpdateSchema), updatePayment);
router.patch("/:id/status", authenticate, requireRole("admin"), validateBody(PaymentUpdateSchema), updatePaymentStatus);
router.delete("/:id", authenticate, requireRole("admin"), deletePayment);

export default router;