import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Product } from '../entities/Product';
import { Category } from '../entities/Category';
import { generateUniqueSlug } from '../utils/slugify';
import { parse } from 'csv-parse/sync';
import fs from 'fs';

const productRepository = AppDataSource.getRepository(Product);
const categoryRepository = AppDataSource.getRepository(Category);

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const { category, featured, search, limit, offset } = req.query;
    
    const queryBuilder = productRepository.createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .where('product.is_active = :active', { active: true });

    if (category) {
      queryBuilder.andWhere('product.category_id = :categoryId', { categoryId: category });
    }

    if (featured === 'true') {
      queryBuilder.andWhere('product.is_featured = :featured', { featured: true });
    }

    if (search) {
      queryBuilder.andWhere(
        '(product.name ILIKE :search OR product.description ILIKE :search OR product.tags::text ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    queryBuilder.orderBy('product.created_at', 'DESC');

    if (limit) {
      queryBuilder.take(parseInt(limit as string));
    }

    if (offset) {
      queryBuilder.skip(parseInt(offset as string));
    }

    const [products, total] = await queryBuilder.getManyAndCount();

    res.json({ products, total });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await productRepository.findOne({
      where: { id: parseInt(id) },
      relations: ['category']
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getProductBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const product = await productRepository.findOne({
      where: { slug },
      relations: ['category']
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const productData = req.body;

    // Generate slug
    const slug = await generateUniqueSlug(productData.name, productRepository);

    // Calculate discount percentage if sale_price provided
    if (productData.sale_price && productData.price) {
      productData.discount_percentage = ((productData.price - productData.sale_price) / productData.price * 100).toFixed(2);
    }

    const product = productRepository.create({
      ...productData,
      slug
    });

    await productRepository.save(product);

    const savedProduct = await productRepository.findOne({
      where: { id: product.id },
      relations: ['category']
    });

    res.status(201).json(savedProduct);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const productData = req.body;

    const product = await productRepository.findOne({ where: { id: parseInt(id) } });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Update slug if name changed
    if (productData.name && productData.name !== product.name) {
      productData.slug = await generateUniqueSlug(productData.name, productRepository, product.id);
    }

    // Calculate discount percentage if sale_price provided
    if (productData.sale_price && productData.price) {
      productData.discount_percentage = ((productData.price - productData.sale_price) / productData.price * 100).toFixed(2);
    } else if (!productData.sale_price) {
      productData.discount_percentage = null;
    }

    await productRepository.update(parseInt(id), productData);

    const updatedProduct = await productRepository.findOne({
      where: { id: parseInt(id) },
      relations: ['category']
    });

    res.json(updatedProduct);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const product = await productRepository.findOne({ where: { id: parseInt(id) } });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    await productRepository.delete(parseInt(id));
    res.json({ message: 'Product deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const importProductsCSV = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileContent = fs.readFileSync(req.file.path, 'utf-8');
    const records = parse(fileContent, {
      columns: true,
      skip_empty_lines: true
    });

    const imported = [];
    const errors = [];

    for (const record of records) {
      try {
        let category = null;
        if (record.category_name) {
          category = await categoryRepository.findOne({ where: { name: record.category_name } });
        }

        const slug = await generateUniqueSlug(record.name, productRepository);

        const product = productRepository.create({
          name: record.name,
          slug,
          description: record.description || null,
          short_description: record.short_description || null,
          price: parseFloat(record.price),
          sale_price: record.sale_price ? parseFloat(record.sale_price) : null,
          stock_quantity: parseInt(record.stock_quantity || '0'),
          stock_status: record.stock_status || 'in_stock',
          tags: record.tags ? record.tags.split(',').map((t: string) => t.trim()) : [],
          meta_keywords: record.meta_keywords ? record.meta_keywords.split(',').map((k: string) => k.trim()) : [],
          is_featured: record.is_featured === 'true' || record.is_featured === '1',
          is_active: record.is_active !== 'false' && record.is_active !== '0',
          category_id: category ? category.id : null
        });

        if (product.sale_price && product.price) {
          product.discount_percentage = parseFloat(((product.price - product.sale_price) / product.price * 100).toFixed(2));
        }

        await productRepository.save(product);
        imported.push(product);
      } catch (error: any) {
        errors.push({ record: record.name, error: error.message });
      }
    }

    // Delete uploaded file
    fs.unlinkSync(req.file.path);

    res.json({
      message: 'Import completed',
      imported: imported.length,
      errors
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
