import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { Product } from '../entities/Product';
import { Category } from '../entities/Category';
import { Order } from '../entities/Order';
import { OrderItem } from '../entities/OrderItem';
import { Customer } from '../entities/Customer';
import { Payment } from '../entities/Payment';
import { HeroSlider } from '../entities/HeroSlider';
import { TrustFeature } from '../entities/TrustFeature';
import { Testimonial } from '../entities/Testimonial';
import { PromoSection } from '../entities/PromoSection';
import { MenuItem } from '../entities/MenuItem';
import { AdminUser } from '../entities/AdminUser';
import { Settings } from '../entities/Settings';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'decorabake',
  password: process.env.DB_PASSWORD || 'decorabake123',
  database: process.env.DB_NAME || 'decorabake_db',
  synchronize: true, // Only for development - disable in production
  logging: false,
  entities: [
    Product,
    Category,
    Order,
    OrderItem,
    Customer,
    Payment,
    HeroSlider,
    TrustFeature,
    Testimonial,
    PromoSection,
    MenuItem,
    AdminUser,
    Settings
  ],
  migrations: [],
  subscribers: [],
});
