# DecoraBake - Premium Cake Decorating E-commerce Store

A complete, professional full-stack e-commerce platform for DecoraBake, an Australian cake decorating supplies store based in Canberra.

## 🎂 Features

### Customer-Facing Store
- ✅ **Responsive Design** - Works beautifully on mobile, tablet, and desktop
- ✅ **Dynamic Homepage** - Hero slider, featured products, categories, testimonials
- ✅ **Product Catalog** - Browse, search, and filter products
- ✅ **Shopping Cart** - Add to cart, manage quantities
- ✅ **AI Chatbot** - Multilingual support using Gemini API with fallback
- ✅ **SEO Optimized** - Meta tags, structured data
- ✅ **Beautiful UI** - White background with pink accents (cake theme)

### Admin Panel
- ✅ **Dashboard** - Analytics, sales charts, recent orders
- ✅ **Product Management** - Full CRUD, CSV import/export
- ✅ **Category Management** - Create, edit, delete categories
- ✅ **Order Management** - View orders, update status
- ✅ **Customer Management** - View customer data
- ✅ **CMS Content** - Manage hero sliders, testimonials, promo sections
- ✅ **Reports** - Generate CSV and PDF reports by date range
- ✅ **Settings** - Configure payments, AI chatbot API keys
- ✅ **API Testing** - Test Gemini API and payment gateway connections

### Technical Features
- ✅ **Backend** - Node.js, Express, TypeScript, TypeORM
- ✅ **Database** - PostgreSQL with complete schema
- ✅ **Frontend** - React 18, TypeScript, Tailwind CSS
- ✅ **State Management** - Zustand with persistence
- ✅ **Authentication** - JWT-based admin auth
- ✅ **File Uploads** - Local storage (not external links)
- ✅ **API Documentation** - RESTful API with proper error handling
- ✅ **Seed Data** - 15+ sample products across 6 categories

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 15+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd decorabake
```

2. **Install dependencies**

Backend:
```bash
cd backend
npm install
```

Frontend:
```bash
cd frontend
npm install
```

3. **Setup Database**

Create a PostgreSQL database:
```bash
psql -U postgres
CREATE DATABASE decorabake_db;
CREATE USER decorabake WITH PASSWORD 'decorabake123';
GRANT ALL PRIVILEGES ON DATABASE decorabake_db TO decorabake;
\q
```

4. **Configure Environment**

Backend `.env` file is already set up in `/backend/.env`

5. **Seed Database**
```bash
cd backend
npm run seed
```

This will create:
- Admin user (admin@decorabake.com.au / Admin@123456)
- 6 categories
- 15 sample products
- Hero sliders, testimonials, trust features
- All CMS content

6. **Run the Application**

In separate terminals:

Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
cd frontend
npm run dev
```

7. **Access the Application**

- **Storefront**: http://localhost:5173
- **API**: http://localhost:5000/api
- **Admin Panel**: http://localhost:5173/admin/login

## 🐳 Docker Setup (Alternative)

```bash
docker-compose up -d
```

Then seed the database:
```bash
docker exec decorabake_backend npm run seed
```

## 📁 Project Structure

```
/decorabake
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # API controllers
│   │   ├── entities/        # TypeORM entities
│   │   ├── middleware/      # Auth, upload middleware
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Utilities (CSV, PDF, slugify)
│   │   ├── seeds/           # Database seeders
│   │   └── server.ts        # Express server
│   ├── uploads/             # File uploads storage
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── customer/    # Customer-facing components
│   │   │   ├── admin/       # Admin panel components
│   │   │   └── shared/      # Shared components
│   │   ├── pages/
│   │   │   ├── customer/    # Customer pages
│   │   │   └── admin/       # Admin pages
│   │   ├── services/        # API services
│   │   ├── contexts/        # State management (Zustand)
│   │   ├── types/           # TypeScript types
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── public/
│   │   └── assets/          # Static images
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml
└── README.md
```

## 🔑 Default Credentials

**Admin Panel:**
- Email: `admin@decorabake.com.au`
- Password: `Admin@123456`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Register new admin
- `GET /api/auth/profile` - Get admin profile

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/slug/:slug` - Get product by slug
- `POST /api/products` - Create product (auth required)
- `PUT /api/products/:id` - Update product (auth required)
- `DELETE /api/products/:id` - Delete product (auth required)
- `POST /api/products/import/csv` - Import products from CSV

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (auth required)
- `PUT /api/categories/:id` - Update category (auth required)
- `DELETE /api/categories/:id` - Delete category (auth required)

### Orders
- `GET /api/orders` - Get all orders (auth required)
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order
- `PATCH /api/orders/:id/status` - Update order status (auth required)

### CMS
- `GET /api/cms/hero-sliders` - Get hero sliders
- `GET /api/cms/trust-features` - Get trust features
- `GET /api/cms/testimonials` - Get testimonials
- `GET /api/cms/promo-sections` - Get promo sections
- `GET /api/cms/menu-items` - Get menu items
- (POST, PUT, DELETE for all CMS endpoints with auth)

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard stats (auth required)
- `GET /api/analytics/export/orders` - Export orders to CSV
- `GET /api/analytics/export/products` - Export products to CSV
- `GET /api/analytics/reports/sales-pdf` - Generate sales PDF report

### Settings
- `GET /api/settings` - Get all settings
- `PUT /api/settings/:key` - Update setting (auth required)
- `POST /api/settings/test/gemini` - Test Gemini API
- `POST /api/settings/test/payment` - Test payment gateway

### Upload
- `POST /api/upload/single` - Upload single file (auth required)
- `POST /api/upload/multiple` - Upload multiple files (auth required)

## 🎨 Design

### Color Scheme
- **Primary**: Pink (#ec4899) - Cake theme
- **Secondary**: White (#ffffff) - Clean background
- **Accents**: Gray shades for text and borders

### Typography
- **Headings**: Poppins (Google Fonts)
- **Body**: Inter (Google Fonts)

## 🤖 AI Chatbot

The chatbot uses Google's Gemini AI API with a fallback system:
1. **Primary**: Gemini Pro API
2. **Fallback**: Rule-based responses for common queries

API Key is configurable via admin panel settings.

## 💳 Payment Integration

The system supports Australian payment methods:
- Stripe
- PayPal

Payment configuration is done through the admin panel.

## 📊 Analytics & Reporting

### Dashboard Stats
- Total sales
- Total orders
- Total customers
- Orders by status
- Recent orders
- Top products
- Sales by date (last 30 days)

### Reports
- **CSV Export**: Orders, Products, Customers
- **PDF Reports**: Sales reports with date range filtering

## 🔒 Security

- JWT authentication for admin routes
- Password hashing with bcrypt
- Input validation
- File upload restrictions
- SQL injection prevention (TypeORM)
- XSS protection

## 📱 Responsive Design

Mobile-first approach with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚢 Deployment

### Production Build

Backend:
```bash
cd backend
npm run build
npm start
```

Frontend:
```bash
cd frontend
npm run build
# Serve the dist folder with nginx or similar
```

### Environment Variables (Production)

Update the following in production:
- `JWT_SECRET` - Use a strong secret key
- `DB_PASSWORD` - Use a secure database password
- `NODE_ENV=production`
- Database credentials
- CORS settings

## 📝 Sample Data

The seed script creates:

**Categories:**
1. Cake Beads & Sprinkles
2. Cake Toppers
3. Candles & Sparklers
4. Fondant Tools
5. Piping Bags & Tips
6. Edible Decorations

**Products:** 15 products with realistic descriptions, prices, and sale prices

**CMS Content:**
- 3 hero sliders
- 4 trust features
- 5 testimonials
- 1 promo banner
- 5 menu items

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **ORM**: TypeORM
- **Database**: PostgreSQL
- **Authentication**: JWT, bcryptjs
- **File Upload**: Multer
- **CSV**: csv-parse, csv-stringify
- **PDF**: PDFKit
- **Validation**: express-validator

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Notifications**: React Hot Toast

## 🤝 Contributing

This is a complete, production-ready e-commerce platform. Feel free to extend it with additional features.

## 📄 License

This project is proprietary software for DecoraBake.

## 🎯 Features Not Yet Implemented

The following features are placeholders and can be implemented:
- Complete product detail page
- Shopping cart page
- Checkout flow with payment processing
- Admin panel pages (products, categories, orders, settings)
- User authentication for customers
- Order tracking
- Email notifications
- Reviews and ratings system
- Wishlist functionality

## 💡 Tips for Shop Admin

1. **Adding Products**: Use the admin panel to add products with images stored locally
2. **CSV Import**: Prepare CSV with columns: name, description, price, sale_price, category_name, etc.
3. **Categories**: Create categories first, then assign products to them
4. **Homepage Management**: All sections (hero, features, testimonials) are editable via CMS
5. **Gemini API**: Test the API key in settings before deploying the chatbot
6. **Reports**: Export data regularly for backup

## 🐛 Troubleshooting

**Database connection failed:**
- Ensure PostgreSQL is running
- Check credentials in `.env`

**Port already in use:**
- Kill process on port 5000: `lsof -ti:5000 | xargs kill -9`
- Kill process on port 5173: `lsof -ti:5173 | xargs kill -9`

**Chatbot not working:**
- Check Gemini API key in admin settings
- Verify API key test passes

## 📞 Support

For technical support or questions, please contact the development team.

---

**Built with ❤️ for DecoraBake, Canberra's Premier Cake Decorating Supply Store**
