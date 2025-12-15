import { Request, Response } from 'express';
import prisma from '../lib/prisma';

export const getCategories = async (req: Request, res: Response) => {
    try {
        const categories = await prisma.category.findMany({ include: { _count: { select: { products: true } } } });
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const createCategory = async (req: Request, res: Response) => {
    try {
        const { name, slug, description } = req.body;
        const category = await prisma.category.create({
            data: { name, slug, description }
        });
        res.json(category);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const updateCategory = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const category = await prisma.category.update({
            where: { id: Number(id) },
            data: req.body
        });
        res.json(category);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const deleteCategory = async (req: Request, res: Response) => {
    try {
        await prisma.category.delete({ where: { id: Number(req.params.id) } });
        res.json({ message: "Category deleted" });
    } catch (error) {
        res.status(500).json({ error });
    }
};
