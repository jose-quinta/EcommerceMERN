import { Router } from 'express';
import {
  getSubcategoryItems,
  getSubcategoryItemById,
  createSubcategoryItem,
  updateSubcategoryItem,
  deleteSubcategoryItem,
} from '../controllers/subcategoryitem.controller';

const router = Router();

router.get('/', getSubcategoryItems);
router.get('/:id', getSubcategoryItemById);
router.post('/', createSubcategoryItem);
router.put('/:id', updateSubcategoryItem);
router.delete('/:id', deleteSubcategoryItem);

export default router;