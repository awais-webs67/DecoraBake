# DecoraBake - Setup Guide

This guide will help you set up and run the DecoraBake e-commerce platform.

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **PostgreSQL** (v15 or higher)
   - Download from: https://www.postgresql.org/download/
   - Verify: `psql --version`

3. **npm** (comes with Node.js)
   - Verify: `npm --version`

4. **Git** (optional, for version control)
   - Download from: https://git-scm.com/

## Step-by-Step Setup

### 1. Install Dependencies

Open your terminal and navigate to the project directory.

**Install Backend Dependencies:**
```bash
cd backend
npm install
```

Expected output: Installation of ~30 packages

**Install Frontend Dependencies:**
```bash
cd ../frontend
npm install
```

Expected output: Installation of ~200 packages

### 2. Setup PostgreSQL Database

**Option A: Using psql CLI**

1. Open your terminal
2. Connect to PostgreSQL:
   ```bash
   psql -U postgres
   ```
3. Create database and user:
   ```sql
   CREATE DATABASE decorabake_db;
   CREATE USER decorabake WITH PASSWORD 'decorabake123';
   GRANT ALL PRIVILEGES ON DATABASE decorabake_db TO decorabake;
   \q
   ```

**Option B: Using pgAdmin (GUI)**

1. Open pgAdmin
2. Right-click on "Databases" → Create → Database
3. Name: `decorabake_db`
4. Owner: Create new login role `decorabake` with password `decorabake123`

### 3. Configure Environment Variables

The backend `.env` file is already configured at `/backend/.env`. 

If you need to change database credentials, edit:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=decorabake
DB_PASSWORD=decorabake123
DB_NAME=decorabake_db
```

### 4. Seed the Database

This step populates the database with sample data:

```bash
cd backend
npm run seed
```

**Expected Output:**
```
✓ Database connected
✓ Cleared existing data
✓ Admin user created
✓ Categories seeded
✓ Products seeded
✓ Hero sliders seeded
✓ Trust features seeded
✓ Testimonials seeded
✓ Promo section seeded
✓ Menu items seeded
✓ Settings seeded

✓✓✓ Database seeded successfully! ✓✓✓

Admin Login:
  Email: admin@decorabake.com.au
  Password: Admin@123456
```

### 5. Start the Application

You need to run both backend and frontend in separate terminals.

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Expected output:
```
✓ Database connected successfully
✓ Server is running on port 5000
✓ API available at http://localhost:5000/api
✓ Health check at http://localhost:5000/health
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v5.0.8  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### 6. Access the Application

Open your web browser and navigate to:

**Customer Storefront:** http://localhost:5173

**Admin Panel:** http://localhost:5173/admin/login
- Email: `admin@decorabake.com.au`
- Password: `Admin@123456`

**API Documentation:** http://localhost:5000/health

## Verification Checklist

After setup, verify the following:

- [ ] Backend is running on http://localhost:5000
- [ ] Frontend is running on http://localhost:5173
- [ ] Homepage loads with hero slider
- [ ] Products are displayed
- [ ] Categories are visible
- [ ] AI chatbot appears (bottom right)
- [ ] Can add products to cart
- [ ] Admin login works
- [ ] Database has sample data

## Common Issues and Solutions

### Issue: "Port 5000 already in use"

**Solution:**
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use a different port in backend/.env:
PORT=5001
```

### Issue: "Database connection failed"

**Solution:**
1. Ensure PostgreSQL is running:
   ```bash
   # macOS/Linux
   sudo service postgresql status
   
   # Windows (Services app)
   Check "postgresql-x64-15" service
   ```
2. Verify credentials in `backend/.env`
3. Test connection:
   ```bash
   psql -U decorabake -d decorabake_db -h localhost
   ```

### Issue: "Cannot find module"

**Solution:**
Delete `node_modules` and reinstall:
```bash
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: "TypeScript compilation errors"

**Solution:**
Ensure TypeScript is installed:
```bash
npm install -g typescript
tsc --version
```

### Issue: "Seed script fails"

**Solution:**
1. Drop and recreate database:
   ```sql
   DROP DATABASE decorabake_db;
   CREATE DATABASE decorabake_db;
   GRANT ALL PRIVILEGES ON DATABASE decorabake_db TO decorabake;
   ```
2. Run seed again:
   ```bash
   npm run seed
   ```

### Issue: "Frontend build fails"

**Solution:**
Check Node.js version (must be 18+):
```bash
node --version
```

Upgrade if needed:
```bash
# Using nvm (recommended)
nvm install 18
nvm use 18
```

### Issue: "Chatbot not responding"

**Solution:**
1. Check Gemini API key in Admin Settings
2. Verify internet connection
3. Check browser console for errors

## Production Deployment

For production deployment:

### 1. Build the Applications

**Backend:**
```bash
cd backend
npm run build
```

**Frontend:**
```bash
cd frontend
npm run build
```

### 2. Update Environment Variables

In production `.env`:
```
NODE_ENV=production
JWT_SECRET=<generate-strong-secret>
DB_PASSWORD=<secure-password>
FRONTEND_URL=https://yourdomain.com
```

### 3. Setup Web Server

Use nginx to serve frontend and proxy API:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    # Frontend
    location / {
        root /path/to/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # API Proxy
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Uploads
    location /uploads {
        proxy_pass http://localhost:5000;
    }
}
```

### 4. Use Process Manager

Use PM2 to keep backend running:
```bash
npm install -g pm2
cd backend
pm2 start dist/server.js --name decorabake-api
pm2 save
pm2 startup
```

### 5. Setup SSL Certificate

Use Let's Encrypt:
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

## Docker Setup (Alternative)

If you prefer Docker:

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Seed database
docker exec decorabake_backend npm run seed

# Stop services
docker-compose down
```

## Testing

### Backend API Tests

Test API endpoints:
```bash
# Health check
curl http://localhost:5000/health

# Get products
curl http://localhost:5000/api/products

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@decorabake.com.au","password":"Admin@123456"}'
```

### Frontend Tests

1. Test homepage load
2. Test product search
3. Test add to cart
4. Test admin login
5. Test chatbot interaction

## Maintenance

### Backup Database

```bash
# Create backup
pg_dump -U decorabake decorabake_db > backup_$(date +%Y%m%d).sql

# Restore backup
psql -U decorabake decorabake_db < backup_20240101.sql
```

### Update Dependencies

```bash
# Check for updates
npm outdated

# Update packages
npm update

# Update major versions (careful!)
npm install <package>@latest
```

### Monitor Logs

```bash
# Backend logs
cd backend
npm run dev

# Check for errors in terminal output
```

## Getting Help

If you encounter issues not covered here:

1. Check the main README.md for detailed documentation
2. Review error messages in terminal
3. Check browser console for frontend errors
4. Verify all prerequisites are installed correctly
5. Ensure PostgreSQL is running and accessible

## Next Steps

After successful setup:

1. **Customize Content**: Log into admin panel and update products, categories, and CMS content
2. **Add Images**: Upload real product images via admin panel
3. **Configure Payments**: Set up Stripe/PayPal credentials in settings
4. **Test Chatbot**: Verify Gemini API key works
5. **Customize Theme**: Modify colors in `frontend/tailwind.config.js`

## Admin Panel Features

Once logged in, you can:

- **Dashboard**: View sales analytics and recent orders
- **Products**: Add, edit, delete products
- **Categories**: Manage product categories
- **Orders**: View and manage customer orders
- **Customers**: View customer information
- **CMS**: Edit homepage content (hero, testimonials, features)
- **Settings**: Configure API keys and payment methods
- **Reports**: Export data as CSV or PDF

## Sample Data Included

The seed script includes:

- **15 Products** across 6 categories
- **3 Hero Sliders** for homepage
- **4 Trust Features** (shipping, security, returns, quality)
- **5 Testimonials** from customers
- **1 Promotional Banner**
- **5 Menu Items** for navigation

All this data can be edited or deleted via the admin panel.

## Support

For technical support:
- Email: support@decorabake.com.au
- Documentation: See README.md

---

**Happy Building! 🎂**
