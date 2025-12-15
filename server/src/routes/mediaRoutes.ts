import express from 'express';
import { getMedia, uploadMedia, deleteMedia } from '../controllers/mediaController';
import { requireAdmin } from '../middleware/authMiddleware';
import { upload } from '../lib/upload';

const router = express.Router();

router.get('/', requireAdmin, getMedia);
router.post('/', requireAdmin, upload.single('file'), uploadMedia);
router.delete('/:filename', requireAdmin, deleteMedia);

export default router;
