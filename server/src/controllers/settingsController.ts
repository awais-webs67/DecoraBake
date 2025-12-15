import { Request, Response } from 'express';
import prisma from '../lib/prisma';

export const getSettings = async (req: Request, res: Response) => {
    try {
        const settings = await prisma.setting.findMany();
        // Convert array to object for easier consumption
        const settingsObj: any = {};
        settings.forEach(s => settingsObj[s.key] = s.value);
        res.json(settingsObj);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const updateSettings = async (req: Request, res: Response) => {
    try {
        const settings = req.body; // Expect { key: value, ... }
        const promises = Object.keys(settings).map(key => {
            return prisma.setting.upsert({
                where: { key },
                update: { value: String(settings[key]) },
                create: { key, value: String(settings[key]) }
            });
        });
        await Promise.all(promises);
        res.json({ message: "Settings updated" });
    } catch (error) {
        res.status(500).json({ error });
    }
};
