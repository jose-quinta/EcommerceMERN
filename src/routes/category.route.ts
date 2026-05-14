import { Router } from "express";
import {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../controllers/category.controller.js";
import { authenticate, requireRole } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import { CategoryUpdateSchema } from "../schemas/category.schema.js";
import categorySchema from "../schemas/category.schema.js";

const router = Router();

router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.post("/", authenticate, requireRole("admin"), validateBody(categorySchema), createCategory);
router.put("/:id", authenticate, requireRole("admin"), validateBody(CategoryUpdateSchema), updateCategory);
router.delete("/:id", authenticate, requireRole("admin"), deleteCategory);

export default router;