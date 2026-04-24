import { Router } from "express";
import { getUsers, getUserById, createUser, updateUser, deleteUser } from "../controllers/user.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import UserCreateSchema, { UserIdSchema } from "../schemas/user.schema.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.get("/", apiRateLimit, authenticate, requireRole("admin"), getUsers);
router.get("/:id", apiRateLimit, authenticate, requireRole("admin"), getUserById);
router.post("/", authenticate, requireRole("admin"), validateBody(UserCreateSchema), createUser);
router.put("/:id", authenticate, requireRole("admin"), validateBody(UserCreateSchema), updateUser);
router.delete("/:id", authenticate, requireRole("admin"), requireRole("admin"), deleteUser);

export default router;