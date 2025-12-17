import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Category } from '../entities/Category';
import { generateUniqueSlug } from '../utils/slugify';

const categoryRepository = AppDataSource.getRepository(Category);

export const getAllCategories = async (req: Request, res: Response) => {
  try {
    const { active } = req.query;
    
    const queryBuilder = categoryRepository.createQueryBuilder('category');

    if (active === 'true') {
      queryBuilder.where('category.is_active = :active', { active: true });
    }

    queryBuilder.orderBy('category.ordering', 'ASC')
      .addOrderBy('category.name', 'ASC');

    const categories = await queryBuilder.getMany();

    res.json(categories);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getCategoryById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const category = await categoryRepository.findOne({
      where: { id: parseInt(id) },
      relations: ['products']
    });

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json(category);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getCategoryBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const category = await categoryRepository.findOne({
      where: { slug },
      relations: ['products']
    });

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json(category);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const categoryData = req.body;

    // Generate slug
    const slug = await generateUniqueSlug(categoryData.name, categoryRepository);

    const category = categoryRepository.create({
      ...categoryData,
      slug
    });

    await categoryRepository.save(category);
    res.status(201).json(category);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const categoryData = req.body;

    const category = await categoryRepository.findOne({ where: { id: parseInt(id) } });
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    // Update slug if name changed
    if (categoryData.name && categoryData.name !== category.name) {
      categoryData.slug = await generateUniqueSlug(categoryData.name, categoryRepository, category.id);
    }

    await categoryRepository.update(parseInt(id), categoryData);

    const updatedCategory = await categoryRepository.findOne({
      where: { id: parseInt(id) }
    });

    res.json(updatedCategory);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const category = await categoryRepository.findOne({ 
      where: { id: parseInt(id) },
      relations: ['products']
    });

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    if (category.products && category.products.length > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete category with products. Please reassign or delete products first.' 
      });
    }

    await categoryRepository.delete(parseInt(id));
    res.json({ message: 'Category deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
