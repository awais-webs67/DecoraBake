import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
  register: (data: any) => api.post('/auth/register', data),
  getProfile: () => api.get('/auth/profile'),
};

// Product APIs
export const productAPI = {
  getAll: (params?: any) => api.get('/products', { params }),
  getById: (id: number) => api.get(`/products/${id}`),
  getBySlug: (slug: string) => api.get(`/products/slug/${slug}`),
  create: (data: any) => api.post('/products', data),
  update: (id: number, data: any) => api.put(`/products/${id}`, data),
  delete: (id: number) => api.delete(`/products/${id}`),
  importCSV: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/products/import/csv', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// Category APIs
export const categoryAPI = {
  getAll: (params?: any) => api.get('/categories', { params }),
  getById: (id: number) => api.get(`/categories/${id}`),
  getBySlug: (slug: string) => api.get(`/categories/slug/${slug}`),
  create: (data: any) => api.post('/categories', data),
  update: (id: number, data: any) => api.put(`/categories/${id}`, data),
  delete: (id: number) => api.delete(`/categories/${id}`),
};

// Order APIs
export const orderAPI = {
  getAll: (params?: any) => api.get('/orders', { params }),
  getById: (id: number) => api.get(`/orders/${id}`),
  create: (data: any) => api.post('/orders', data),
  updateStatus: (id: number, status: string) => api.patch(`/orders/${id}/status`, { status }),
  delete: (id: number) => api.delete(`/orders/${id}`),
};

// Customer APIs
export const customerAPI = {
  getAll: (params?: any) => api.get('/customers', { params }),
  getById: (id: number) => api.get(`/customers/${id}`),
  create: (data: any) => api.post('/customers', data),
  update: (id: number, data: any) => api.put(`/customers/${id}`, data),
  delete: (id: number) => api.delete(`/customers/${id}`),
};

// CMS APIs
export const cmsAPI = {
  // Hero Sliders
  getHeroSliders: (params?: any) => api.get('/cms/hero-sliders', { params }),
  createHeroSlider: (data: any) => api.post('/cms/hero-sliders', data),
  updateHeroSlider: (id: number, data: any) => api.put(`/cms/hero-sliders/${id}`, data),
  deleteHeroSlider: (id: number) => api.delete(`/cms/hero-sliders/${id}`),

  // Trust Features
  getTrustFeatures: (params?: any) => api.get('/cms/trust-features', { params }),
  createTrustFeature: (data: any) => api.post('/cms/trust-features', data),
  updateTrustFeature: (id: number, data: any) => api.put(`/cms/trust-features/${id}`, data),
  deleteTrustFeature: (id: number) => api.delete(`/cms/trust-features/${id}`),

  // Testimonials
  getTestimonials: (params?: any) => api.get('/cms/testimonials', { params }),
  createTestimonial: (data: any) => api.post('/cms/testimonials', data),
  updateTestimonial: (id: number, data: any) => api.put(`/cms/testimonials/${id}`, data),
  deleteTestimonial: (id: number) => api.delete(`/cms/testimonials/${id}`),

  // Promo Sections
  getPromoSections: (params?: any) => api.get('/cms/promo-sections', { params }),
  createPromoSection: (data: any) => api.post('/cms/promo-sections', data),
  updatePromoSection: (id: number, data: any) => api.put(`/cms/promo-sections/${id}`, data),
  deletePromoSection: (id: number) => api.delete(`/cms/promo-sections/${id}`),

  // Menu Items
  getMenuItems: (params?: any) => api.get('/cms/menu-items', { params }),
  createMenuItem: (data: any) => api.post('/cms/menu-items', data),
  updateMenuItem: (id: number, data: any) => api.put(`/cms/menu-items/${id}`, data),
  deleteMenuItem: (id: number) => api.delete(`/cms/menu-items/${id}`),
};

// Analytics APIs
export const analyticsAPI = {
  getDashboardStats: (params?: any) => api.get('/analytics/dashboard', { params }),
  exportOrdersCSV: (params?: any) => api.get('/analytics/export/orders', { params, responseType: 'blob' }),
  exportProductsCSV: () => api.get('/analytics/export/products', { responseType: 'blob' }),
  exportCustomersCSV: () => api.get('/analytics/export/customers', { responseType: 'blob' }),
  generateSalesReportPDF: (params?: any) => api.get('/analytics/reports/sales-pdf', { params, responseType: 'blob' }),
};

// Settings APIs
export const settingsAPI = {
  getAll: (params?: any) => api.get('/settings', { params }),
  get: (key: string) => api.get(`/settings/${key}`),
  update: (key: string, value: string, category?: string) => 
    api.put(`/settings/${key}`, { value, category }),
  delete: (key: string) => api.delete(`/settings/${key}`),
  testGemini: (apiKey: string) => api.post('/settings/test/gemini', { apiKey }),
  testPayment: (gateway: string, apiKey: string) => 
    api.post('/settings/test/payment', { gateway, apiKey }),
};

// Upload APIs
export const uploadAPI = {
  single: (file: File, uploadType: string = 'products') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('uploadType', uploadType);
    return api.post('/upload/single', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  multiple: (files: File[], uploadType: string = 'products') => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    formData.append('uploadType', uploadType);
    return api.post('/upload/multiple', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default api;
