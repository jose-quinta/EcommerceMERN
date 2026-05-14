import { Router } from "express";
import { getPermissions, getPermissionById, createPermission, updatePermission, deletePermission } from "../controllers/permission.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import PermissionCreateSchema, { PermissionUpdateSchema } from "../schemas/permission.schema.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.get("/", apiRateLimit, authenticate, requireRole("admin"), getPermissions);
router.get("/:id", apiRateLimit, authenticate, requireRole("admin"), getPermissionById);
router.post("/", authenticate, requireRole("admin"), validateBody(PermissionCreateSchema), createPermission);
router.put("/:id", authenticate, requireRole("admin"), validateBody(PermissionUpdateSchema), updatePermission);
router.delete("/:id", authenticate, requireRole("admin"), deletePermission);

export default router;