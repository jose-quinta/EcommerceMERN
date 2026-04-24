import { Router } from "express";
import { getCartItems, getCartItemById, getCartItemsByCartId, createCartItem, updateCartItem, deleteCartItem } from "../controllers/cartitem.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import CartItemCreateSchema from "../schemas/cartitem.schema.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.get("/", apiRateLimit, authenticate, getCartItems);
router.get("/:id", apiRateLimit, authenticate, getCartItemById);
router.get("/cart/:cartId", apiRateLimit, authenticate, getCartItemsByCartId);
router.post("/", authenticate, validateBody(CartItemCreateSchema), createCartItem);
router.put("/:id", authenticate, validateBody(CartItemCreateSchema), updateCartItem);
router.delete("/:id", authenticate, deleteCartItem);

export default router;