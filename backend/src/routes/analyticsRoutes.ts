import { Router } from 'express';
import {
  getDashboardStats,
  exportOrdersCSV,
  exportProductsCSV,
  exportCustomersCSV,
  generateSalesReportPDF
} from '../controllers/analyticsController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/dashboard', authMiddleware, getDashboardStats);
router.get('/export/orders', authMiddleware, exportOrdersCSV);
router.get('/export/products', authMiddleware, exportProductsCSV);
router.get('/export/customers', authMiddleware, exportCustomersCSV);
router.get('/reports/sales-pdf', authMiddleware, generateSalesReportPDF);

export default router;
