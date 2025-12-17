import { Router } from 'express';
import { uploadFile, uploadMultipleFiles } from '../controllers/uploadController';
import { upload } from '../middleware/upload';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.post('/single', authMiddleware, upload.single('file'), uploadFile);
router.post('/multiple', authMiddleware, upload.array('files', 10), uploadMultipleFiles);

export default router;
