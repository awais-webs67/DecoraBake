import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { HeroSlider } from '../entities/HeroSlider';
import { TrustFeature } from '../entities/TrustFeature';
import { Testimonial } from '../entities/Testimonial';
import { PromoSection } from '../entities/PromoSection';
import { MenuItem } from '../entities/MenuItem';

const heroSliderRepository = AppDataSource.getRepository(HeroSlider);
const trustFeatureRepository = AppDataSource.getRepository(TrustFeature);
const testimonialRepository = AppDataSource.getRepository(Testimonial);
const promoSectionRepository = AppDataSource.getRepository(PromoSection);
const menuItemRepository = AppDataSource.getRepository(MenuItem);

// Hero Sliders
export const getAllHeroSliders = async (req: Request, res: Response) => {
  try {
    const { enabled } = req.query;
    const queryBuilder = heroSliderRepository.createQueryBuilder('slider');

    if (enabled === 'true') {
      queryBuilder.where('slider.enabled = :enabled', { enabled: true });
    }

    queryBuilder.orderBy('slider.ordering', 'ASC');
    const sliders = await queryBuilder.getMany();

    res.json(sliders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createHeroSlider = async (req: Request, res: Response) => {
  try {
    const slider = heroSliderRepository.create(req.body);
    await heroSliderRepository.save(slider);
    res.status(201).json(slider);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateHeroSlider = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await heroSliderRepository.update(parseInt(id), req.body);
    const slider = await heroSliderRepository.findOne({ where: { id: parseInt(id) } });
    res.json(slider);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteHeroSlider = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await heroSliderRepository.delete(parseInt(id));
    res.json({ message: 'Hero slider deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Trust Features
export const getAllTrustFeatures = async (req: Request, res: Response) => {
  try {
    const { enabled } = req.query;
    const queryBuilder = trustFeatureRepository.createQueryBuilder('feature');

    if (enabled === 'true') {
      queryBuilder.where('feature.enabled = :enabled', { enabled: true });
    }

    queryBuilder.orderBy('feature.ordering', 'ASC');
    const features = await queryBuilder.getMany();

    res.json(features);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createTrustFeature = async (req: Request, res: Response) => {
  try {
    const feature = trustFeatureRepository.create(req.body);
    await trustFeatureRepository.save(feature);
    res.status(201).json(feature);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTrustFeature = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await trustFeatureRepository.update(parseInt(id), req.body);
    const feature = await trustFeatureRepository.findOne({ where: { id: parseInt(id) } });
    res.json(feature);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteTrustFeature = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await trustFeatureRepository.delete(parseInt(id));
    res.json({ message: 'Trust feature deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Testimonials
export const getAllTestimonials = async (req: Request, res: Response) => {
  try {
    const { enabled } = req.query;
    const queryBuilder = testimonialRepository.createQueryBuilder('testimonial');

    if (enabled === 'true') {
      queryBuilder.where('testimonial.enabled = :enabled', { enabled: true });
    }

    queryBuilder.orderBy('testimonial.ordering', 'ASC');
    const testimonials = await queryBuilder.getMany();

    res.json(testimonials);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createTestimonial = async (req: Request, res: Response) => {
  try {
    const testimonial = testimonialRepository.create(req.body);
    await testimonialRepository.save(testimonial);
    res.status(201).json(testimonial);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTestimonial = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await testimonialRepository.update(parseInt(id), req.body);
    const testimonial = await testimonialRepository.findOne({ where: { id: parseInt(id) } });
    res.json(testimonial);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteTestimonial = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await testimonialRepository.delete(parseInt(id));
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Promo Sections
export const getAllPromoSections = async (req: Request, res: Response) => {
  try {
    const { enabled } = req.query;
    const queryBuilder = promoSectionRepository.createQueryBuilder('promo');

    if (enabled === 'true') {
      queryBuilder.where('promo.enabled = :enabled', { enabled: true });
    }

    const promos = await queryBuilder.getMany();
    res.json(promos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createPromoSection = async (req: Request, res: Response) => {
  try {
    const promo = promoSectionRepository.create(req.body);
    await promoSectionRepository.save(promo);
    res.status(201).json(promo);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updatePromoSection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await promoSectionRepository.update(parseInt(id), req.body);
    const promo = await promoSectionRepository.findOne({ where: { id: parseInt(id) } });
    res.json(promo);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deletePromoSection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await promoSectionRepository.delete(parseInt(id));
    res.json({ message: 'Promo section deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Menu Items
export const getAllMenuItems = async (req: Request, res: Response) => {
  try {
    const { enabled } = req.query;
    const queryBuilder = menuItemRepository.createQueryBuilder('menu');

    if (enabled === 'true') {
      queryBuilder.where('menu.enabled = :enabled', { enabled: true });
    }

    queryBuilder.orderBy('menu.ordering', 'ASC');
    const menuItems = await queryBuilder.getMany();

    res.json(menuItems);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createMenuItem = async (req: Request, res: Response) => {
  try {
    const menuItem = menuItemRepository.create(req.body);
    await menuItemRepository.save(menuItem);
    res.status(201).json(menuItem);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateMenuItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await menuItemRepository.update(parseInt(id), req.body);
    const menuItem = await menuItemRepository.findOne({ where: { id: parseInt(id) } });
    res.json(menuItem);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteMenuItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await menuItemRepository.delete(parseInt(id));
    res.json({ message: 'Menu item deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
