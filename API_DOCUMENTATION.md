# DecoraBake API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

Most admin endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-token-here>
```

---

## Authentication Endpoints

### POST /api/auth/login
Admin login to get JWT token.

**Request Body:**
```json
{
  "email": "admin@decorabake.com.au",
  "password": "Admin@123456"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "id": 1,
    "email": "admin@decorabake.com.au",
    "name": "Admin User"
  }
}
```

**Error Responses:**
- `400 Bad Request` - Missing email or password
- `401 Unauthorized` - Invalid credentials

---

### POST /api/auth/register
Register a new admin user.

**Request Body:**
```json
{
  "email": "newadmin@decorabake.com.au",
  "name": "New Admin",
  "password": "SecurePassword123"
}
```

**Response (201 Created):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "id": 2,
    "email": "newadmin@decorabake.com.au",
    "name": "New Admin"
  }
}
```

---

### GET /api/auth/profile
Get current admin profile (requires authentication).

**Response (200 OK):**
```json
{
  "id": 1,
  "email": "admin@decorabake.com.au",
  "name": "Admin User"
}
```

---

## Product Endpoints

### GET /api/products
Get all products with optional filters.

**Query Parameters:**
- `category` (number) - Filter by category ID
- `featured` (boolean) - Filter featured products ("true" or "false")
- `search` (string) - Search in name, description, tags
- `limit` (number) - Limit results
- `offset` (number) - Offset for pagination

**Example:** `/api/products?category=1&featured=true&limit=10`

**Response (200 OK):**
```json
{
  "products": [
    {
      "id": 1,
      "name": "Rainbow Confetti Sprinkles",
      "slug": "rainbow-confetti-sprinkles",
      "description": "Colorful rainbow confetti sprinkles...",
      "price": 8.95,
      "sale_price": 6.95,
      "discount_percentage": 22.35,
      "featured_image": "/uploads/products/rainbow-sprinkles.jpg",
      "stock_quantity": 50,
      "is_featured": true,
      "category": {
        "id": 1,
        "name": "Cake Beads & Sprinkles"
      },
      "created_at": "2024-01-15T10:30:00.000Z"
    }
  ],
  "total": 15
}
```

---

### GET /api/products/:id
Get product by ID.

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Rainbow Confetti Sprinkles",
  "slug": "rainbow-confetti-sprinkles",
  "description": "Colorful rainbow confetti sprinkles...",
  "short_description": "Colorful rainbow confetti sprinkles",
  "price": 8.95,
  "sale_price": 6.95,
  "discount_percentage": 22.35,
  "images": ["/uploads/products/rainbow-sprinkles.jpg"],
  "featured_image": "/uploads/products/rainbow-sprinkles.jpg",
  "stock_quantity": 50,
  "stock_status": "in_stock",
  "tags": ["sprinkles", "rainbow", "confetti"],
  "meta_title": null,
  "meta_description": null,
  "meta_keywords": ["cake sprinkles", "rainbow sprinkles"],
  "is_featured": true,
  "is_active": true,
  "category_id": 1,
  "category": {
    "id": 1,
    "name": "Cake Beads & Sprinkles"
  },
  "created_at": "2024-01-15T10:30:00.000Z",
  "updated_at": "2024-01-15T10:30:00.000Z"
}
```

---

### GET /api/products/slug/:slug
Get product by slug (SEO-friendly).

**Example:** `/api/products/slug/rainbow-confetti-sprinkles`

**Response:** Same as GET /api/products/:id

---

### POST /api/products
Create a new product (requires authentication).

**Request Body:**
```json
{
  "name": "New Product",
  "description": "Full product description",
  "short_description": "Short description",
  "price": 19.99,
  "sale_price": 14.99,
  "featured_image": "/uploads/products/new-product.jpg",
  "images": ["/uploads/products/new-product.jpg"],
  "stock_quantity": 100,
  "stock_status": "in_stock",
  "tags": ["new", "featured"],
  "meta_keywords": ["product", "cake"],
  "is_featured": true,
  "is_active": true,
  "category_id": 1
}
```

**Response (201 Created):**
```json
{
  "id": 16,
  "name": "New Product",
  "slug": "new-product",
  "price": 19.99,
  "sale_price": 14.99,
  "discount_percentage": 25.01,
  ...
}
```

---

### PUT /api/products/:id
Update a product (requires authentication).

**Request Body:** Same as POST (all fields optional)

**Response (200 OK):** Updated product object

---

### DELETE /api/products/:id
Delete a product (requires authentication).

**Response (200 OK):**
```json
{
  "message": "Product deleted successfully"
}
```

---

### POST /api/products/import/csv
Import products from CSV file (requires authentication).

**Request:** multipart/form-data with file field named "file"

**CSV Format:**
```csv
name,description,price,sale_price,stock_quantity,category_name,tags,is_featured
"Product 1","Description",19.99,14.99,50,"Cake Beads & Sprinkles","tag1,tag2",true
```

**Response (200 OK):**
```json
{
  "message": "Import completed",
  "imported": 10,
  "errors": []
}
```

---

## Category Endpoints

### GET /api/categories
Get all categories.

**Query Parameters:**
- `active` (boolean) - Filter active categories only

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Cake Beads & Sprinkles",
    "slug": "cake-beads-sprinkles",
    "description": "Beautiful cake beads and sprinkles...",
    "image": "/uploads/categories/beads-sprinkles.jpg",
    "ordering": 1,
    "is_active": true,
    "created_at": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### POST /api/categories
Create a new category (requires authentication).

**Request Body:**
```json
{
  "name": "New Category",
  "description": "Category description",
  "image": "/uploads/categories/new-category.jpg",
  "ordering": 7,
  "is_active": true
}
```

**Response (201 Created):** Category object with auto-generated slug

---

### PUT /api/categories/:id
Update a category (requires authentication).

---

### DELETE /api/categories/:id
Delete a category (requires authentication).

**Note:** Cannot delete categories with products. Reassign products first.

---

## Order Endpoints

### GET /api/orders
Get all orders with filters (requires authentication).

**Query Parameters:**
- `status` (string) - pending, processing, shipped, delivered, cancelled
- `startDate` (date) - Filter orders from date
- `endDate` (date) - Filter orders until date
- `limit` (number)
- `offset` (number)

**Response (200 OK):**
```json
{
  "orders": [
    {
      "id": 1,
      "order_number": "ORD-20240115001",
      "customer": {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com"
      },
      "status": "pending",
      "subtotal": 45.50,
      "shipping_cost": 9.99,
      "tax": 5.45,
      "total": 60.94,
      "order_items": [
        {
          "product_name": "Rainbow Sprinkles",
          "quantity": 2,
          "price": 6.95,
          "total": 13.90
        }
      ],
      "payment": {
        "payment_method": "stripe",
        "status": "paid"
      },
      "created_at": "2024-01-15T14:30:00.000Z"
    }
  ],
  "total": 25
}
```

---

### POST /api/orders
Create a new order.

**Request Body:**
```json
{
  "customer": {
    "email": "customer@example.com",
    "name": "Jane Smith",
    "phone": "0412345678",
    "address": "123 Main St",
    "city": "Canberra",
    "state": "ACT",
    "postcode": "2600",
    "country": "Australia"
  },
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    },
    {
      "product_id": 5,
      "quantity": 1
    }
  ],
  "shipping": {
    "cost": 9.99,
    "tax": 5.45,
    "address": "123 Main St",
    "city": "Canberra",
    "state": "ACT",
    "postcode": "2600",
    "country": "Australia"
  },
  "payment_method": "stripe",
  "notes": "Please deliver in the morning"
}
```

**Response (201 Created):** Complete order object

---

### PATCH /api/orders/:id/status
Update order status (requires authentication).

**Request Body:**
```json
{
  "status": "shipped"
}
```

**Valid statuses:** pending, processing, shipped, delivered, cancelled

---

## Customer Endpoints

### GET /api/customers
Get all customers (requires authentication).

**Query Parameters:**
- `search` (string) - Search in name, email, phone

**Response (200 OK):**
```json
{
  "customers": [
    {
      "id": 1,
      "email": "customer@example.com",
      "name": "Jane Smith",
      "phone": "0412345678",
      "city": "Canberra",
      "state": "ACT",
      "created_at": "2024-01-10T10:00:00.000Z"
    }
  ],
  "total": 45
}
```

---

### POST /api/customers
Create a new customer.

**Request Body:**
```json
{
  "email": "newcustomer@example.com",
  "name": "New Customer",
  "phone": "0412345678",
  "address": "456 Another St",
  "city": "Canberra",
  "state": "ACT",
  "postcode": "2601",
  "country": "Australia"
}
```

---

## CMS Endpoints

### Hero Sliders

#### GET /api/cms/hero-sliders
Get all hero sliders.

**Query Parameters:**
- `enabled` (boolean) - Filter enabled sliders only

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "image": "/uploads/hero/hero1.jpg",
    "heading": "Welcome to DecoraBake",
    "description": "Your one-stop shop...",
    "button_text": "Shop Now",
    "button_url": "/products",
    "enabled": true,
    "ordering": 1
  }
]
```

#### POST /api/cms/hero-sliders
Create hero slider (requires authentication).

#### PUT /api/cms/hero-sliders/:id
Update hero slider (requires authentication).

#### DELETE /api/cms/hero-sliders/:id
Delete hero slider (requires authentication).

---

### Trust Features

#### GET /api/cms/trust-features
Get all trust features.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "icon": "truck",
    "title": "Fast Shipping",
    "description": "Quick delivery across Australia",
    "ordering": 1,
    "enabled": true
  }
]
```

**Available icons:** truck, shield, refresh, star

---

### Testimonials

#### GET /api/cms/testimonials
Get all testimonials.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "customer_name": "Sarah Mitchell",
    "rating": 5,
    "review": "Absolutely love DecoraBake!",
    "image": "/uploads/testimonials/customer1.jpg",
    "ordering": 1,
    "enabled": true
  }
]
```

---

### Promo Sections

#### GET /api/cms/promo-sections
Get promo sections.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "background_image": "/uploads/promo/promo-banner.jpg",
    "heading": "Special Offer - 20% Off",
    "text": "Get 20% off on selected tools",
    "button_text": "Shop Sale",
    "button_url": "/products",
    "enabled": true
  }
]
```

---

### Menu Items

#### GET /api/cms/menu-items
Get navigation menu items.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "label": "Home",
    "url": "/",
    "ordering": 1,
    "enabled": true
  }
]
```

---

## Analytics Endpoints

### GET /api/analytics/dashboard
Get dashboard statistics (requires authentication).

**Query Parameters:**
- `startDate` (date)
- `endDate` (date)

**Response (200 OK):**
```json
{
  "totalSales": "12450.50",
  "totalOrders": 145,
  "totalCustomers": 89,
  "ordersByStatus": [
    { "status": "pending", "count": "12" },
    { "status": "shipped", "count": "45" },
    { "status": "delivered", "count": "88" }
  ],
  "recentOrders": [...],
  "topProducts": [...],
  "salesByDate": [
    { "date": "2024-01-15", "total": "450.50", "count": "5" }
  ]
}
```

---

### GET /api/analytics/export/orders
Export orders to CSV (requires authentication).

**Query Parameters:**
- `startDate` (date)
- `endDate` (date)
- `status` (string)

**Response:** CSV file download

---

### GET /api/analytics/export/products
Export products to CSV (requires authentication).

**Response:** CSV file download

---

### GET /api/analytics/export/customers
Export customers to CSV (requires authentication).

**Response:** CSV file download

---

### GET /api/analytics/reports/sales-pdf
Generate sales report PDF (requires authentication).

**Query Parameters:**
- `startDate` (date)
- `endDate` (date)

**Response:** PDF file download

---

## Settings Endpoints

### GET /api/settings
Get all settings.

**Query Parameters:**
- `category` (string) - Filter by category (general, ai, payment)

**Response (200 OK):**
```json
{
  "store_name": "DecoraBake",
  "store_email": "info@decorabake.com.au",
  "gemini_api_key": "AIzaSy...",
  "payment_gateway": "stripe"
}
```

---

### GET /api/settings/:key
Get specific setting by key.

**Response (200 OK):**
```json
{
  "key": "store_name",
  "value": "DecoraBake"
}
```

---

### PUT /api/settings/:key
Update or create setting (requires authentication).

**Request Body:**
```json
{
  "value": "New Value",
  "category": "general"
}
```

---

### POST /api/settings/test/gemini
Test Gemini API key (requires authentication).

**Request Body:**
```json
{
  "apiKey": "AIzaSyBz_7cvqRLN_FRo32tgTyP8ecSsLrxSYNM"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Gemini API is working correctly"
}
```

---

### POST /api/settings/test/payment
Test payment gateway connection (requires authentication).

**Request Body:**
```json
{
  "gateway": "stripe",
  "apiKey": "sk_test_..."
}
```

---

## Upload Endpoints

### POST /api/upload/single
Upload single file (requires authentication).

**Request:** multipart/form-data
- `file` (file) - Image file
- `uploadType` (string) - products, categories, hero, testimonials, promo

**Response (200 OK):**
```json
{
  "success": true,
  "filename": "uuid-filename.jpg",
  "url": "/uploads/products/uuid-filename.jpg",
  "path": "/app/uploads/products/uuid-filename.jpg"
}
```

---

### POST /api/upload/multiple
Upload multiple files (requires authentication).

**Request:** multipart/form-data
- `files` (array of files) - Image files (max 10)
- `uploadType` (string) - products, categories, hero, testimonials, promo

**Response (200 OK):**
```json
{
  "success": true,
  "files": [
    {
      "filename": "uuid-1.jpg",
      "url": "/uploads/products/uuid-1.jpg"
    },
    {
      "filename": "uuid-2.jpg",
      "url": "/uploads/products/uuid-2.jpg"
    }
  ]
}
```

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "error": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "error": "Authentication required"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Error message"
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. In production, consider implementing rate limiting using `express-rate-limit`.

---

## CORS

CORS is configured to allow requests from:
- `http://localhost:5173` (development)
- Configure production URL in .env: `FRONTEND_URL`

---

## File Uploads

**Allowed file types:** jpeg, jpg, png, gif, webp
**Max file size:** 5MB (configurable in .env)
**Storage:** Local filesystem in `/backend/uploads/`

---

## Pagination

For endpoints that return lists, use:
- `limit` - Number of items to return
- `offset` - Number of items to skip

Example: `/api/products?limit=20&offset=40` (page 3 with 20 items per page)

---

## Best Practices

1. **Always include Authorization header** for protected endpoints
2. **Validate input** before sending requests
3. **Handle errors gracefully** on client side
4. **Use pagination** for large datasets
5. **Implement retry logic** for failed requests
6. **Cache GET requests** where appropriate

---

## Example: Complete Workflow

### 1. Admin Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@decorabake.com.au","password":"Admin@123456"}'
```

### 2. Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Sprinkles",
    "price": 9.99,
    "category_id": 1
  }'
```

### 3. Get Products
```bash
curl http://localhost:5000/api/products?category=1&limit=10
```

### 4. Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer": {
      "email": "test@example.com",
      "name": "Test Customer"
    },
    "items": [{"product_id": 1, "quantity": 2}],
    "payment_method": "stripe"
  }'
```

---

## Postman Collection

Import this collection into Postman for easy API testing:

```json
{
  "info": {
    "name": "DecoraBake API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "url": "http://localhost:5000/api/auth/login",
            "body": {
              "mode": "raw",
              "raw": "{\"email\":\"admin@decorabake.com.au\",\"password\":\"Admin@123456\"}"
            }
          }
        }
      ]
    }
  ]
}
```

---

**For more information, see README.md or SETUP_GUIDE.md**
