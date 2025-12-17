import { Router } from 'express';
import {
  getAllSettings,
  getSetting,
  updateSetting,
  deleteSetting,
  testGeminiAPI,
  testPaymentGateway
} from '../controllers/settingsController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/', getAllSettings);
router.get('/:key', getSetting);
router.put('/:key', authMiddleware, updateSetting);
router.delete('/:key', authMiddleware, deleteSetting);
router.post('/test/gemini', authMiddleware, testGeminiAPI);
router.post('/test/payment', authMiddleware, testPaymentGateway);

export default router;
