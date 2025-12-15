import express from 'express';
import { getSettings, updateSettings } from '../controllers/settingsController';
import { requireAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', requireAdmin, getSettings);
router.post('/', requireAdmin, updateSettings);

export default router;
