import { Request, Response } from 'express';
import prisma from '../lib/prisma';
import fs from 'fs';
import csv from 'csv-parser';

export const getProducts = async (req: Request, res: Response) => {
    try {
        const { category, search, sort } = req.query;
        let whereClause: any = { isActive: true };

        if (category) {
            whereClause.category = { slug: String(category) };
        }
        
        if (search) {
            whereClause.OR = [
                { name: { contains: String(search) } }, // SQLite doesn't support mode: 'insensitive' natively easily without raw query or specific collation, but Contains works for basic matches.
                { description: { contains: String(search) } }
            ];
        }

        const products = await prisma.product.findMany({
            where: whereClause,
            include: { category: true }
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: "Error fetching products" });
    }
};

export const getProduct = async (req: Request, res: Response) => {
    try {
        const product = await prisma.product.findUnique({
            where: { id: Number(req.params.id) },
            include: { category: true }
        });
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, slug, description, price, salePrice, stock, categoryId, tags } = req.body;
        // Images are handled via separate upload endpoint usually or multipart form data.
        // Assuming multipart here or JSON with image paths if uploaded separately.
        
        // If images came as files in this request (using middleware)
        const files = req.files as Express.Multer.File[];
        const imagePaths = files ? files.map(f => `/uploads/${f.filename}`) : [];

        const product = await prisma.product.create({
            data: {
                name,
                slug,
                description,
                price: Number(price),
                salePrice: salePrice ? Number(salePrice) : null,
                stock: Number(stock),
                categoryId: Number(categoryId),
                tags,
                images: JSON.stringify(imagePaths)
            }
        });
        res.json(product);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const data = req.body;
        
        if (data.price) data.price = Number(data.price);
        if (data.salePrice) data.salePrice = Number(data.salePrice);
        if (data.stock) data.stock = Number(data.stock);
        if (data.categoryId) data.categoryId = Number(data.categoryId);

        // Handle Image updates? complex. For now, assume simple metadata update or full replace.

        const product = await prisma.product.update({
            where: { id: Number(id) },
            data
        });
        res.json(product);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        await prisma.product.delete({ where: { id: Number(req.params.id) } });
        res.json({ message: "Product deleted" });
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const importProducts = async (req: Request, res: Response) => {
    if (!req.file) return res.status(400).json({ message: "No CSV file uploaded" });

    const results: any[] = [];
    fs.createReadStream(req.file.path)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', async () => {
            // Process results
            try {
                for (const row of results) {
                    // Expect columns: name, slug, price, stock, category_slug
                    // This is simplified. 
                    await prisma.product.create({
                        data: {
                            name: row.name,
                            slug: row.slug || row.name.toLowerCase().replace(/ /g, '-'),
                            price: Number(row.price),
                            stock: Number(row.stock || 0),
                            description: row.description || '',
                            images: JSON.stringify([]),
                            // Basic logic to find/create category could go here
                        }
                    });
                }
                res.json({ message: `Imported ${results.length} products` });
            } catch (error) {
                res.status(500).json({ error: "Error processing CSV", details: error });
            }
            // Cleanup uploaded file
            fs.unlinkSync(req.file!.path);
        });
};
