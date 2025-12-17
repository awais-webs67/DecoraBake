import { Router } from 'express';
import {
  getAllHeroSliders,
  createHeroSlider,
  updateHeroSlider,
  deleteHeroSlider,
  getAllTrustFeatures,
  createTrustFeature,
  updateTrustFeature,
  deleteTrustFeature,
  getAllTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  getAllPromoSections,
  createPromoSection,
  updatePromoSection,
  deletePromoSection,
  getAllMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
} from '../controllers/cmsController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// Hero Sliders
router.get('/hero-sliders', getAllHeroSliders);
router.post('/hero-sliders', authMiddleware, createHeroSlider);
router.put('/hero-sliders/:id', authMiddleware, updateHeroSlider);
router.delete('/hero-sliders/:id', authMiddleware, deleteHeroSlider);

// Trust Features
router.get('/trust-features', getAllTrustFeatures);
router.post('/trust-features', authMiddleware, createTrustFeature);
router.put('/trust-features/:id', authMiddleware, updateTrustFeature);
router.delete('/trust-features/:id', authMiddleware, deleteTrustFeature);

// Testimonials
router.get('/testimonials', getAllTestimonials);
router.post('/testimonials', authMiddleware, createTestimonial);
router.put('/testimonials/:id', authMiddleware, updateTestimonial);
router.delete('/testimonials/:id', authMiddleware, deleteTestimonial);

// Promo Sections
router.get('/promo-sections', getAllPromoSections);
router.post('/promo-sections', authMiddleware, createPromoSection);
router.put('/promo-sections/:id', authMiddleware, updatePromoSection);
router.delete('/promo-sections/:id', authMiddleware, deletePromoSection);

// Menu Items
router.get('/menu-items', getAllMenuItems);
router.post('/menu-items', authMiddleware, createMenuItem);
router.put('/menu-items/:id', authMiddleware, updateMenuItem);
router.delete('/menu-items/:id', authMiddleware, deleteMenuItem);

export default router;
