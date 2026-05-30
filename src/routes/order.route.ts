import { Router } from "express";
import { getOrders, getOrderById, getOrdersByCustomerId, createOrder, updateOrder, updateOrderStatus, deleteOrder } from "../controllers/order.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import OrderCreateSchema, { OrderUpdateSchema } from "../schemas/order.schema.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.get("/", apiRateLimit, authenticate, requireRole("admin", "vendor"), getOrders);
router.get("/:id", apiRateLimit, authenticate, getOrderById);
router.get("/customer/:customerId", apiRateLimit, authenticate, getOrdersByCustomerId);
router.post("/", authenticate, validateBody(OrderCreateSchema), createOrder);
router.put("/:id", authenticate, validateBody(OrderUpdateSchema), updateOrder);
router.patch("/:id/status", authenticate, requireRole("admin", "vendor"), validateBody(OrderUpdateSchema), updateOrderStatus);
router.delete("/:id", authenticate, requireRole("admin", "vendor"), deleteOrder);

export default router;