import { Router } from "express";
import { getRoles, getRoleById, createRole, updateRole, deleteRole, getRolePermissions, setRolePermissions } from "../controllers/role.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import RoleCreateSchema, { RoleUpdateSchema } from "../schemas/role.schema.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.get("/", apiRateLimit, authenticate, requireRole("admin"), getRoles);
router.get("/:id", apiRateLimit, authenticate, requireRole("admin"), getRoleById);
router.post("/", authenticate, requireRole("admin"), validateBody(RoleCreateSchema), createRole);
router.put("/:id", authenticate, requireRole("admin"), validateBody(RoleUpdateSchema), updateRole);
router.delete("/:id", authenticate, requireRole("admin"), deleteRole);
router.get("/:id/permissions", authenticate, requireRole("admin"), getRolePermissions);
router.put("/:id/permissions", authenticate, requireRole("admin"), setRolePermissions);

export default router;