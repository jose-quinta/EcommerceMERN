import { Router } from "express";
import { getCarts, getCartById, getCartByCustomerId, createCart, updateCart, deleteCart } from "../controllers/cart.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import CartCreateSchema, { CartIdSchema } from "../schemas/cart.schema.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.get("/", apiRateLimit, authenticate, getCarts);
router.get("/:id", apiRateLimit, authenticate, getCartById);
router.get("/customer/:customerId", apiRateLimit, authenticate, getCartByCustomerId);
router.post("/", authenticate, validateBody(CartCreateSchema), createCart);
router.put("/:id", authenticate, validateBody(CartIdSchema), updateCart);
router.delete("/:id", authenticate, deleteCart);

export default router;