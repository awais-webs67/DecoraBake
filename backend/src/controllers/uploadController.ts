import { Request, Response } from 'express';
import path from 'path';

export const uploadFile = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileUrl = `/uploads/${req.body.uploadType || 'products'}/${req.file.filename}`;

    res.json({
      success: true,
      filename: req.file.filename,
      url: fileUrl,
      path: req.file.path
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const uploadMultipleFiles = async (req: Request, res: Response) => {
  try {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const uploadType = req.body.uploadType || 'products';
    const files = req.files.map(file => ({
      filename: file.filename,
      url: `/uploads/${uploadType}/${file.filename}`,
      path: file.path
    }));

    res.json({
      success: true,
      files
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
