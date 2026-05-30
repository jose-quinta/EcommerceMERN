import { Router } from 'express';
import {
  getSubcategoryItems,
  getSubcategoryItemById,
  getItemsBySubCategoryId,
  createSubcategoryItem,
  updateSubcategoryItem,
  deleteSubcategoryItem,
} from '../controllers/subcategoryitem.controller.js';
import { authenticate, requireRole } from '../middlewares/auth.middleware.js';
import { validateBody } from '../middlewares/schema.middleware.js';
import productSchema, { SubCategoryItemUpdateSchema } from '../schemas/subcategoryitem.schema.js';

const router = Router();

router.get('/', getSubcategoryItems);
router.get('/by-subcategory/:subCategoryId', getItemsBySubCategoryId);
router.get('/:id', getSubcategoryItemById);
router.post('/', authenticate, requireRole("admin"), validateBody(productSchema), createSubcategoryItem);
router.put('/:id', authenticate, requireRole("admin"), validateBody(SubCategoryItemUpdateSchema), updateSubcategoryItem);
router.delete('/:id', authenticate, requireRole("admin"), deleteSubcategoryItem);

export default router;