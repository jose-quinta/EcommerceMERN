import { Router } from 'express';
import {
    getSubCategories,
    getSubCategoryById,
    createSubCategory,
    updateSubCategory,
    deleteSubCategory,
} from '../controllers/subcategory.controller';
import subCategorySchema from '../schemas/subcategory.schema';
import { validateSchema } from '../middlewares/schema.middleware';

const router = Router();

router.get('/', getSubCategories);
router.get('/:id', getSubCategoryById);
router.post('/', validateSchema(subCategorySchema), createSubCategory);
router.put('/:id', updateSubCategory);
router.delete('/:id', deleteSubCategory);

export default router;