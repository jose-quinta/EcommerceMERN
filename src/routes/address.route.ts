import { Router } from "express";
import { getAddresses, getAddressById, getAddressesByCustomerId, createAddress, updateAddress, deleteAddress } from "../controllers/address.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import AddressCreateSchema, { AddressUpdateSchema } from "../schemas/address.schema.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.get("/", apiRateLimit, authenticate, getAddresses);
router.get("/:id", apiRateLimit, authenticate, getAddressById);
router.get("/customer/:customerId", apiRateLimit, authenticate, getAddressesByCustomerId);
router.post("/", authenticate, validateBody(AddressCreateSchema), createAddress);
router.put("/:id", authenticate, validateBody(AddressUpdateSchema), updateAddress);
router.delete("/:id", authenticate, deleteAddress);

export default router;