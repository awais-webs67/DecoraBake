import express from 'express';
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct, importProducts } from '../controllers/productController';
import { requireAdmin } from '../middleware/authMiddleware';
import { upload } from '../lib/upload';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/', requireAdmin, upload.array('images'), createProduct);
router.put('/:id', requireAdmin, updateProduct);
router.delete('/:id', requireAdmin, deleteProduct);
router.post('/import', requireAdmin, upload.single('file'), importProducts);

export default router;
