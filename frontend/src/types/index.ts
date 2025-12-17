export interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string;
  short_description?: string;
  price: number;
  sale_price?: number;
  discount_percentage?: number;
  images?: string[];
  featured_image?: string;
  stock_quantity: number;
  stock_status: string;
  tags?: string[];
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string[];
  is_featured: boolean;
  is_active: boolean;
  category_id?: number;
  category?: Category;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  ordering: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  products?: Product[];
}

export interface Customer {
  id: number;
  email: string;
  name: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  postcode?: string;
  country?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  price: number;
  total: number;
  product?: Product;
}

export interface Payment {
  id: number;
  order_id: number;
  payment_method: string;
  status: string;
  amount: number;
  transaction_id?: string;
  payment_details?: string;
  created_at: string;
}

export interface Order {
  id: number;
  order_number: string;
  customer_id: number;
  status: string;
  subtotal: number;
  shipping_cost: number;
  tax: number;
  total: number;
  shipping_address?: string;
  shipping_city?: string;
  shipping_state?: string;
  shipping_postcode?: string;
  shipping_country?: string;
  notes?: string;
  customer?: Customer;
  order_items?: OrderItem[];
  payment?: Payment;
  created_at: string;
  updated_at: string;
}

export interface HeroSlider {
  id: number;
  image: string;
  heading: string;
  description?: string;
  button_text?: string;
  button_url?: string;
  enabled: boolean;
  ordering: number;
  created_at: string;
  updated_at: string;
}

export interface TrustFeature {
  id: number;
  icon: string;
  title: string;
  description?: string;
  ordering: number;
  enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: number;
  customer_name: string;
  rating: number;
  review: string;
  image?: string;
  ordering: number;
  enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface PromoSection {
  id: number;
  background_image: string;
  heading: string;
  text?: string;
  button_text?: string;
  button_url?: string;
  enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: number;
  label: string;
  url: string;
  parent_id?: number;
  ordering: number;
  enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface Settings {
  [key: string]: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface AdminUser {
  id: number;
  email: string;
  name: string;
}

export interface DashboardStats {
  totalSales: string;
  totalOrders: number;
  totalCustomers: number;
  ordersByStatus: { status: string; count: string }[];
  recentOrders: Order[];
  topProducts: any[];
  salesByDate: { date: string; total: string; count: string }[];
}
