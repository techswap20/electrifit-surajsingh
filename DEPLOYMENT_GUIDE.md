# ElectriFit - Deployment Guide

## Quick Start - Pull Latest Version on Live Server

### Step 1: SSH into Live Server
```bash
ssh user@your-live-server.com
cd /path/to/electrifit
```

### Step 2: Pull Latest Code
```bash
git pull origin master
```

### Step 3: Install/Update Dependencies

#### Frontend Dependencies
```bash
npm install
npm run build
```

#### Backend (PHP - no dependencies needed)
Backend runs with PHP directly. Ensure PHP 8.0+ is installed.

### Step 4: Set Up Database

#### Option A: Using Complete Schema (Recommended - Fresh Installation)
```bash
mysql -u root -p electrifit < backend/complete-database-schema.sql
```

#### Option B: If Database Exists (Update Only)
```bash
mysql -u root -p electrifit < backend/setup-database.sql
```

#### Option C: Add Missing Tables Only
```bash
mysql -u root -p electrifit < backend/api/add-missing-tables.sql
```

### Step 5: Update Configuration Files

#### Update Backend Config
Edit `backend/config.php`:
```php
// Set to production environment
define('ENV', 'production');
define('DEBUG', false);

// Update database credentials for live server
$DB_HOST = 'your-db-host';
$DB_USER = 'your-db-user';
$DB_PASS = 'your-db-password';
$DB_NAME = 'electrifit';
```

#### Update Frontend API Config  
Edit `src/config/api.js`:
```javascript
// For production
const API_BASE_URL = 'https://your-live-domain.com/backend/api';
const UPLOAD_URL = 'https://your-live-domain.com/backend/uploads';
const BACKEND_URL = 'https://your-live-domain.com/backend';
```

### Step 6: Build Frontend
```bash
npm run build
# This creates dist/ folder for production
```

### Step 7: Configure Web Server

#### For Apache with .htaccess
```
# .htaccess in root directory handles routing
# Already included in repository
```

#### For Nginx
```nginx
location / {
    try_files $uri $uri/ /index.html;
}

location /backend/api {
    try_files $uri $uri/ /backend/api/router.php;
}
```

### Step 8: Set Permissions
```bash
# Set proper permissions for uploads
chmod -R 755 backend/uploads
chmod -R 755 backend/uploads/products
chmod -R 755 backend/uploads/categories
chmod -R 755 backend/uploads/sliders
chmod -R 755 backend/uploads/brands

# Set proper permissions for files
chmod -R 644 src
chmod -R 644 backend
```

### Step 9: Verify Installation

#### Check Database Tables
```bash
mysql -u root -p electrifit -e "SHOW TABLES;"
```

#### Test API Endpoint
```bash
curl https://your-live-domain.com/backend/api/products.php?limit=1
```

#### Check Frontend
Visit `https://your-live-domain.com/electrifit/` in browser

---

## What's Included in This Push

### Database Files ✅
- `backend/complete-database-schema.sql` - Full database schema with all tables
- `backend/setup-database.sql` - Initial database setup
- `backend/setup-tables.sql` - Table creation
- Product images stored in `product_images` table
- All configuration data and settings

### Source Code ✅
- **Frontend** (React)
  - `src/pages/productdetail/ProductDetail.jsx` - Gallery images fix
  - `src/pages/home/Home.jsx` - Lightning Deals discount display
  - `src/pages/shop/Shop.jsx` - Shop page
  - `src/components/` - All React components
  - `src/config/api.js` - API configuration (update for live)

- **Backend** (PHP)
  - `backend/api/products.php` - Product API with images array
  - `backend/api/upload-image.php` - Image upload
  - `backend/api/categories.php` - Categories API
  - All other API endpoints

### Configuration Files ✅
- `backend/config.php` - Backend configuration
- `backend/config-production.php` - Production config template
- `src/config/api.js` - Frontend API config (update for live)
- `vite.config.js` - Build configuration
- `package.json` - Node dependencies

### Latest Features ✅
- ✅ Gallery images displaying on product detail page
- ✅ Discount badges on Lightning Deals section
- ✅ Product variations with pricing
- ✅ Full admin panel functionality
- ✅ Complete API with image handling

---

## Troubleshooting

### Gallery Images Not Showing
**Issue**: Images not displaying on product detail page
**Solution**: 
1. Verify API returns `product.images` array:
   ```bash
   curl "http://your-domain/backend/api/products.php?id=10"
   ```
2. Check `product_images` table has data:
   ```bash
   mysql -u root -p electrifit -e "SELECT * FROM product_images LIMIT 5;"
   ```
3. Verify image files exist in `backend/uploads/products/`
4. Check `BACKEND_URL` in `src/config/api.js` is correct

### CORS Errors
**Solution**: Update backend CORS headers in API files:
```php
header('Access-Control-Allow-Origin: https://your-live-domain.com');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
```

### Database Connection Failed
**Solution**: Verify credentials in `backend/config.php`:
```php
$servername = 'your-db-host';
$username = 'your-db-user';
$password = 'your-db-password';
$dbname = 'electrifit';
```

### Images Upload Failing
**Solution**: Check PHP settings:
```php
// php.ini settings needed
upload_max_filesize = 20M
post_max_size = 25M
```

---

## Git Commands for Updates

### After deployment, to get latest updates:
```bash
cd /path/to/electrifit
git fetch origin
git pull origin master
npm install
npm run build
```

### To check version:
```bash
git log -1 --oneline
```

---

## Database Export/Backup

### Export Current Database
Use the included utility:
```bash
php backend/export-database.php
```

This creates a timestamped SQL file with all data.

### Manual Backup
```bash
mysqldump -u root -p electrifit > electrifit_backup_$(date +%Y%m%d).sql
```

---

## Support Information

**Latest Commit**: 6dcce57
**Date**: May 24, 2026
**Features**:
- Gallery images display fix (product detail page)
- Lightning Deals discount badges
- Product variations system
- Admin panel with product management

All files are tracked in Git and ready for production deployment via SSH pull.

✅ **Ready for Live Deployment**
