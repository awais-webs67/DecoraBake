import express from 'express';
import { login, register, setupAdmin, getUsers } from '../controllers/authController';
import { requireAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/setup-admin', setupAdmin);
router.get('/users', requireAdmin, getUsers);

export default router;
