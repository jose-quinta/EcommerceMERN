import { Router } from "express";
import {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../controllers/category.controller";
import { validateSchema } from "../middlewares/schema.middleware";
import categorySchema from "../schemas/category.schema";


const router = Router();

router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.post("/", validateSchema(categorySchema), createCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;