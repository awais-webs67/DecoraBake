import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

const UPLOADS_DIR = path.join(__dirname, '../../uploads');

export const getMedia = (req: Request, res: Response) => {
    try {
        if (!fs.existsSync(UPLOADS_DIR)) {
            return res.json([]);
        }
        const files = fs.readdirSync(UPLOADS_DIR).map(file => ({
            name: file,
            url: `/uploads/${file}`,
            size: fs.statSync(path.join(UPLOADS_DIR, file)).size
        }));
        // Sort by newest
        files.sort((a, b) => {
             const statA = fs.statSync(path.join(UPLOADS_DIR, a.name));
             const statB = fs.statSync(path.join(UPLOADS_DIR, b.name));
             return statB.birthtime.getTime() - statA.birthtime.getTime();
        });

        res.json(files);
    } catch (error) {
        res.status(500).json({ error: "Error fetching media" });
    }
};

export const uploadMedia = (req: Request, res: Response) => {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    res.json({ 
        message: "File uploaded", 
        file: { 
            name: req.file.filename, 
            url: `/uploads/${req.file.filename}` 
        } 
    });
};

export const deleteMedia = (req: Request, res: Response) => {
    const { filename } = req.params;
    const filepath = path.join(UPLOADS_DIR, filename);
    if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
        res.json({ message: "File deleted" });
    } else {
        res.status(404).json({ message: "File not found" });
    }
};
