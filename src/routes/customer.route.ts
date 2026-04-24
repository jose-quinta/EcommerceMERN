import { Router } from "express";
import { getCustomers, getCustomerById, createCustomer, updateCustomer, deleteCustomer } from "../controllers/customer.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import CustomerCreateSchema from "../schemas/customer.schema.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.get("/", apiRateLimit, authenticate, requireRole("admin"), getCustomers);
router.get("/:id", apiRateLimit, authenticate, getCustomerById);
router.post("/", authenticate, validateBody(CustomerCreateSchema), createCustomer);
router.put("/:id", authenticate, validateBody(CustomerCreateSchema), updateCustomer);
router.delete("/:id", authenticate, requireRole("admin"), deleteCustomer);

export default router;