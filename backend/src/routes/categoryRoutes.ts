import { Router } from 'express';
import { 
  getAllCategories, 
  getCategoryById, 
  getCategoryBySlug,
  createCategory, 
  updateCategory, 
  deleteCategory 
} from '../controllers/categoryController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/', getAllCategories);
router.get('/:id', getCategoryById);
router.get('/slug/:slug', getCategoryBySlug);
router.post('/', authMiddleware, createCategory);
router.put('/:id', authMiddleware, updateCategory);
router.delete('/:id', authMiddleware, deleteCategory);

export default router;
