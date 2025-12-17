# DecoraBake - Quick Start (5 Minutes)

Get your DecoraBake store running in 5 minutes!

## Prerequisites Check

```bash
node --version    # Must be 18+
psql --version    # Must be installed
npm --version     # Must be installed
```

## 1. Setup Database (1 minute)

```bash
psql -U postgres -c "CREATE DATABASE decorabake_db;"
psql -U postgres -c "CREATE USER decorabake WITH PASSWORD 'decorabake123';"
psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE decorabake_db TO decorabake;"
```

## 2. Install Dependencies (2 minutes)

```bash
# Backend
cd backend && npm install

# Frontend (in new terminal)
cd frontend && npm install
```

## 3. Seed Database (30 seconds)

```bash
cd backend
npm run seed
```

You should see:
```
✓✓✓ Database seeded successfully! ✓✓✓

Admin Login:
  Email: admin@decorabake.com.au
  Password: Admin@123456
```

## 4. Start Services (30 seconds)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Wait for: `✓ Server is running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Wait for: `Local: http://localhost:5173/`

## 5. Access Store (30 seconds)

Open browser:

- **Storefront**: http://localhost:5173
- **Admin**: http://localhost:5173/admin/login
  - Email: `admin@decorabake.com.au`
  - Password: `Admin@123456`

## Verify It Works

✅ Homepage shows hero slider
✅ Products are displayed
✅ Chatbot icon appears (bottom right)
✅ Can click "Add to Cart"
✅ Admin login successful

## What's Included

- **15 Sample Products** (sprinkles, toppers, tools, etc.)
- **6 Categories** (beads, toppers, candles, fondant, piping, edible)
- **3 Hero Sliders** on homepage
- **5 Testimonials** from customers
- **AI Chatbot** with Gemini API
- **Admin Panel** with full CRUD
- **Analytics Dashboard**
- **CSV/PDF Reports**

## Next Steps

1. **Login to Admin**: http://localhost:5173/admin/login
2. **Explore Dashboard**: See analytics and recent activity
3. **Add Products**: Navigate to Products → Add New
4. **Upload Images**: Use the upload feature for product images
5. **Customize Homepage**: Edit hero sliders, testimonials, etc.
6. **Test Chatbot**: Click the chat icon and ask questions
7. **Try Checkout**: Add products to cart and proceed to checkout

## Common Issues

**"Port already in use"**
```bash
lsof -ti:5000 | xargs kill -9  # Kill backend
lsof -ti:5173 | xargs kill -9  # Kill frontend
```

**"Database connection failed"**
```bash
# Check PostgreSQL is running
sudo service postgresql status   # Linux
brew services list               # macOS
# Then restart services
```

**"Cannot find module"**
```bash
# Reinstall dependencies
cd backend && rm -rf node_modules && npm install
cd frontend && rm -rf node_modules && npm install
```

## Architecture Overview

```
┌─────────────────┐
│   Frontend      │  React + TypeScript + Tailwind
│   Port: 5173    │  Customer Store + Admin Panel
└────────┬────────┘
         │
         ↓ HTTP/REST API
┌────────────────┐
│   Backend      │  Node.js + Express + TypeORM
│   Port: 5000   │  RESTful API + Auth + Upload
└────────┬───────┘
         │
         ↓ SQL
┌────────────────┐
│  PostgreSQL    │  Database
│   Port: 5432   │  All Data Storage
└────────────────┘
```

## Key Features Demo

### 1. AI Chatbot
- Click chat icon (bottom right)
- Ask: "What products do you have?"
- Uses Gemini AI with fallback

### 2. Product Management
- Admin → Products → Add New
- Fill form, upload image
- Supports sale prices (shows discount automatically)

### 3. CSV Import
- Admin → Products → Import CSV
- Upload CSV file with products
- Bulk import supported

### 4. Reports
- Admin → Analytics → Export
- Generate CSV or PDF reports
- Filter by date range

### 5. CMS Content
- Admin → CMS → Hero Sliders
- Edit homepage content
- No hardcoded text!

## Tech Stack

**Backend:**
- Node.js + Express
- TypeScript
- TypeORM + PostgreSQL
- JWT Auth
- Multer (file uploads)

**Frontend:**
- React 18
- TypeScript
- Tailwind CSS
- Zustand (state)
- Framer Motion (animations)

**AI:**
- Google Gemini API
- Fallback system
- Multilingual support

## File Structure

```
/decorabake
├── backend/
│   ├── src/
│   │   ├── controllers/    # API logic
│   │   ├── entities/       # Database models
│   │   ├── routes/         # API routes
│   │   └── seeds/          # Sample data
│   └── uploads/            # Product images
├── frontend/
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Page components
│   │   └── services/       # API calls
│   └── public/assets/      # Static files
└── docker-compose.yml      # Docker setup
```

## Sample API Calls

```bash
# Get all products
curl http://localhost:5000/api/products

# Get categories
curl http://localhost:5000/api/categories

# Login (get token)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@decorabake.com.au","password":"Admin@123456"}'

# Create product (with token)
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","price":9.99}'
```

## Performance Tips

1. **Enable caching** in production
2. **Optimize images** before upload
3. **Use CDN** for static assets
4. **Enable gzip compression**
5. **Add database indexes**

## Security Checklist

- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ SQL injection prevention (ORM)
- ✅ File upload validation
- ✅ CORS configuration
- ⚠️ HTTPS required in production
- ⚠️ Environment variables secured
- ⚠️ Rate limiting recommended

## Production Deployment

Quick production checklist:

1. Change `JWT_SECRET` in .env
2. Update database password
3. Set `NODE_ENV=production`
4. Build frontend: `npm run build`
5. Build backend: `npm run build`
6. Use PM2 or Docker
7. Setup nginx reverse proxy
8. Enable HTTPS (Let's Encrypt)
9. Setup database backups
10. Enable monitoring

## Resources

- **Full Documentation**: README.md
- **Setup Guide**: SETUP_GUIDE.md
- **API Docs**: http://localhost:5000/health
- **Admin Panel**: http://localhost:5173/admin

## Sample Products

The seed includes:
1. Rainbow Confetti Sprinkles ($6.95 - SALE)
2. Gold Sugar Beads ($12.50)
3. Happy Birthday Acrylic Topper ($12.99 - SALE)
4. Wedding Love Birds Topper ($24.99)
5. Russian Piping Tips Set ($24.99 - SALE)
6. Edible Pearl Beads ($10.99 - SALE)
7. ...and 9 more!

## Admin Features

- **Dashboard**: Real-time analytics
- **Products**: CRUD + CSV import
- **Categories**: Full management
- **Orders**: Status tracking
- **Customers**: View all data
- **CMS**: Homepage editor
- **Reports**: CSV & PDF export
- **Settings**: API keys, payments

## Customer Features

- **Browse Products**: By category, search
- **Product Details**: Full descriptions
- **Shopping Cart**: Add, remove, update
- **Checkout**: Multi-step process
- **AI Chatbot**: 24/7 assistance
- **Responsive**: Mobile-friendly

## Need Help?

Check these in order:
1. SETUP_GUIDE.md - Detailed setup instructions
2. README.md - Full documentation
3. Terminal errors - Most issues show clear error messages
4. Browser console - For frontend issues

## That's It!

You now have a fully functional e-commerce store with:
- ✅ Professional design
- ✅ Admin panel
- ✅ AI chatbot
- ✅ Sample data
- ✅ Analytics
- ✅ Reports
- ✅ SEO ready
- ✅ Mobile responsive

**Ready to customize and launch! 🚀🎂**
