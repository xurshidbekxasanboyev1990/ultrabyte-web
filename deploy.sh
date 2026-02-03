#!/bin/bash

# ultrabyte.uz - VPS Deployment Script
# Run this script on your VPS server

echo "🚀 ultrabyte.uz deployment boshlandi..."

# Variables
DOMAIN="ultrabyte.uz"
APP_DIR="/var/www/$DOMAIN"
USER="www-data"
VPS_IP="77.237.239.235"

# Update system
echo "📦 Sistema yangilanmoqda..."
sudo apt update && sudo apt upgrade -y

# Install Nginx
echo "🔧 Nginx o'rnatilmoqda..."
sudo apt install nginx -y

# Install Certbot for SSL
echo "🔐 SSL uchun Certbot o'rnatilmoqda..."
sudo apt install certbot python3-certbot-nginx -y

# Create app directory
echo "📁 Papka yaratilmoqda..."
sudo mkdir -p $APP_DIR
sudo chown -R $USER:$USER $APP_DIR

# Copy files (run from local machine)
echo "📤 Fayllarni yuklash uchun local mashinadan:"
echo "scp -r dist/ultrabyte-angular/browser/* user@your-vps-ip:$APP_DIR/"

# Setup Nginx config
echo "⚙️ Nginx sozlanmoqda..."
sudo cp nginx.conf /etc/nginx/sites-available/$DOMAIN
sudo ln -sf /etc/nginx/sites-available/$DOMAIN /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test Nginx config
sudo nginx -t

# Get SSL certificate
echo "🔐 SSL sertifikati olinmoqda..."
sudo certbot --nginx -d $DOMAIN -d www.$DOMAIN --non-interactive --agree-tos -m admin@$DOMAIN

# Restart Nginx
echo "🔄 Nginx qayta ishga tushirilmoqda..."
sudo systemctl restart nginx
sudo systemctl enable nginx

# Setup firewall
echo "🛡️ Firewall sozlanmoqda..."
sudo ufw allow 'Nginx Full'
sudo ufw allow ssh
sudo ufw --force enable

echo "✅ Deployment tugadi!"
echo "🌐 Sayt: https://$DOMAIN"
echo "🔑 Admin: https://$DOMAIN/admin"
echo "   Username: ultrabyteadmin"
echo "   Password: ultrabyte123"
