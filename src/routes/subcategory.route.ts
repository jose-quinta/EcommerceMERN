import { Router } from 'express';
import {
    getSubCategories,
    getSubCategoryById,
    createSubCategory,
    updateSubCategory,
    deleteSubCategory,
} from '../controllers/subcategory.controller.js';
import { authenticate, requireRole } from '../middlewares/auth.middleware.js';
import subCategorySchema, { SubCategoryUpdateSchema } from '../schemas/subcategory.schema.js';
import { validateBody } from '../middlewares/schema.middleware.js';

const router = Router();

router.get('/', getSubCategories);
router.get('/:id', getSubCategoryById);
router.post('/', authenticate, requireRole("admin"), validateBody(subCategorySchema), createSubCategory);
router.put('/:id', authenticate, requireRole("admin"), validateBody(SubCategoryUpdateSchema), updateSubCategory);
router.delete('/:id', authenticate, requireRole("admin"), deleteSubCategory);

export default router;