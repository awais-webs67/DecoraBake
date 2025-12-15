import express from 'express';
import { createOrder, getOrders, updateOrderStatus, exportOrders, getAnalytics } from '../controllers/orderController';
import { authenticate, requireAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', createOrder); // Can be public or authenticated
router.get('/', requireAdmin, getOrders);
router.put('/:id/status', requireAdmin, updateOrderStatus);
router.get('/export', requireAdmin, exportOrders);
router.get('/analytics', requireAdmin, getAnalytics);

export default router;
