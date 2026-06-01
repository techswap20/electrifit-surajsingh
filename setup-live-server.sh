#!/bin/bash

# ElectriFit Live Server Setup Script
# This script automates the setup process when pulling on a live server via SSH

set -e  # Exit on any error

echo "=========================================="
echo "ElectriFit - Live Server Setup"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Pull latest code
echo -e "${YELLOW}[1/8]${NC} Pulling latest code from GitHub..."
git pull origin master
echo -e "${GREEN}✓${NC} Code pulled successfully"
echo ""

# Step 2: Install frontend dependencies
echo -e "${YELLOW}[2/8]${NC} Installing frontend dependencies..."
npm install
echo -e "${GREEN}✓${NC} Dependencies installed"
echo ""

# Step 3: Build frontend
echo -e "${YELLOW}[3/8]${NC} Building frontend..."
npm run build
echo -e "${GREEN}✓${NC} Frontend built successfully"
echo ""

# Step 4: Check if database exists
echo -e "${YELLOW}[4/8]${NC} Checking database configuration..."
read -p "Database host (default: localhost): " DB_HOST
DB_HOST=${DB_HOST:-localhost}

read -p "Database name (default: electrifit): " DB_NAME
DB_NAME=${DB_NAME:-electrifit}

read -p "Database user (default: root): " DB_USER
DB_USER=${DB_USER:-root}

read -sp "Database password: " DB_PASS
echo ""

# Test database connection
if mysql -h "$DB_HOST" -u "$DB_USER" -p"$DB_PASS" -e "USE $DB_NAME; SHOW TABLES;" > /dev/null 2>&1; then
    echo -e "${GREEN}✓${NC} Database connection successful"
    read -p "Run full schema import? (y/n): " IMPORT_DB
    if [ "$IMPORT_DB" = "y" ]; then
        mysql -h "$DB_HOST" -u "$DB_USER" -p"$DB_PASS" "$DB_NAME" < backend/complete-database-schema.sql
        echo -e "${GREEN}✓${NC} Database schema imported"
    fi
else
    echo -e "${RED}✗${NC} Database connection failed. Creating database..."
    mysql -h "$DB_HOST" -u "$DB_USER" -p"$DB_PASS" -e "CREATE DATABASE IF NOT EXISTS $DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
    mysql -h "$DB_HOST" -u "$DB_USER" -p"$DB_PASS" "$DB_NAME" < backend/complete-database-schema.sql
    echo -e "${GREEN}✓${NC} Database created and schema imported"
fi
echo ""

# Step 5: Update backend configuration
echo -e "${YELLOW}[5/8]${NC} Setting up backend configuration..."
cat > backend/.env.local <<EOF
DB_HOST=$DB_HOST
DB_NAME=$DB_NAME
DB_USER=$DB_USER
DB_PASS=$DB_PASS
EOF
echo -e "${GREEN}✓${NC} Backend configuration created"
echo ""

# Step 6: Update frontend API config
echo -e "${YELLOW}[6/8]${NC} Configuring frontend API..."
read -p "Live domain (e.g., example.com): " LIVE_DOMAIN
read -p "Base path (default: /electrifit): " BASE_PATH
BASE_PATH=${BASE_PATH:-/electrifit}

cat > src/config/api-production.js <<EOF
// Production API Configuration
// Generated on $(date)

export const BACKEND_URL = 'https://${LIVE_DOMAIN}${BASE_PATH}/backend';
export const API_BASE_URL = 'https://${LIVE_DOMAIN}${BASE_PATH}/backend/api';
export const UPLOAD_URL = 'https://${LIVE_DOMAIN}${BASE_PATH}/backend/uploads';
export const PUBLIC_BASE_URL = 'https://${LIVE_DOMAIN}${BASE_PATH}';
EOF
echo -e "${GREEN}✓${NC} Production API configuration created"
echo ""

# Step 7: Set up directory permissions
echo -e "${YELLOW}[7/8]${NC} Setting directory permissions..."
chmod -R 755 backend/uploads
chmod -R 755 backend/uploads/products
chmod -R 755 backend/uploads/categories
chmod -R 755 backend/uploads/sliders
chmod -R 755 backend/uploads/brands
chmod -R 755 backend/uploads/gallery
chmod -R 755 backend/uploads/variations
echo -e "${GREEN}✓${NC} Permissions set"
echo ""

# Step 8: Verify installation
echo -e "${YELLOW}[8/8]${NC} Verifying installation..."
echo ""
echo "Checking database tables..."
mysql -h "$DB_HOST" -u "$DB_USER" -p"$DB_PASS" "$DB_NAME" -e "SHOW TABLES;" | head -10
echo ""
echo -e "${GREEN}✓${NC} Installation complete!"
echo ""

echo "=========================================="
echo "Setup Summary"
echo "=========================================="
echo -e "Domain: ${GREEN}https://${LIVE_DOMAIN}${BASE_PATH}${NC}"
echo -e "Database: ${GREEN}${DB_NAME}@${DB_HOST}${NC}"
echo -e "Frontend Build: ${GREEN}dist/${NC}"
echo -e "Backend API: ${GREEN}backend/api/${NC}"
echo ""
echo "Next steps:"
echo "1. Update backend/config.php with your credentials"
echo "2. Configure web server (Apache/Nginx) for routing"
echo "3. Set up SSL certificate (HTTPS)"
echo "4. Configure email settings (if needed)"
echo "5. Update Vite config for production build"
echo ""
echo "Visit: https://${LIVE_DOMAIN}${BASE_PATH}/ to test"
echo ""
