#!/bin/bash

# Start PHP-FPM
php-fpm -D

# Wait for MySQL to be ready
echo "Waiting for MySQL..."
sleep 10

# Run migrations
php artisan migrate --force

# Seed database
php artisan db:seed --force

# Generate Swagger documentation
php artisan l5-swagger:generate

# Clear and cache config
php artisan config:cache
php artisan route:cache

# Start Nginx
nginx -g "daemon off;"