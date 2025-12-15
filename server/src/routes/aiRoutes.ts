import express from 'express';
import { chat, testAI } from '../controllers/aiController';
import { requireAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/chat', chat);
router.get('/test', requireAdmin, testAI);

export default router;
