import { Router } from "express";
import { getOrderItems, getOrderItemById, getOrderItemsByOrderId, createOrderItem, updateOrderItem, deleteOrderItem } from "../controllers/orderitem.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import OrderItemCreateSchema, { OrderItemUpdateSchema } from "../schemas/orderitem.schema.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.get("/", apiRateLimit, authenticate, requireRole("admin"), getOrderItems);
router.get("/:id", apiRateLimit, authenticate, getOrderItemById);
router.get("/order/:orderId", apiRateLimit, authenticate, getOrderItemsByOrderId);
router.post("/", authenticate, validateBody(OrderItemCreateSchema), createOrderItem);
router.put("/:id", authenticate, validateBody(OrderItemUpdateSchema), updateOrderItem);
router.delete("/:id", authenticate, requireRole("admin"), deleteOrderItem);

export default router;