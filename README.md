# Task Management Application

A full-stack task management application built with Laravel (Backend API), ReactJS (Frontend), MySQL (Database), and Docker.

## Features

### Backend (Laravel API)
- RESTful API with full CRUD operations
- MySQL database with migrations and seeders
- Form request validation
- API Resource transformers
- Swagger/OpenAPI documentation
- CORS middleware for frontend integration
- Proper error handling with JSON responses

### Frontend (React)
- Modern, responsive UI with Tailwind CSS
- Task list with filtering (All, Completed, Pending)
- Add, edit, and delete tasks
- Toggle task completion status
- Real-time statistics dashboard
- Loading states and error handling
- Confirmation dialogs for destructive actions

### Docker
- Containerized application with docker-compose
- MySQL database container
- Laravel backend with PHP-FPM and Nginx
- React development server
- Automated setup and initialization

## Prerequisites

- Docker Desktop (includes Docker and Docker Compose)
- Git (for cloning the repository)

**Note:** You don't need PHP, Composer, Node.js, or MySQL installed locally. Everything runs in Docker containers.

## Quick Start

### 1. Clone or Extract Project

```bash
# If using git
git clone <repository-url>
cd task-management

# If using ZIP
# Extract the ZIP file and navigate to the project directory
```

### 2. Backend Setup

```bash
cd backend

# Copy environment file
cp .env.example .env

# Update .env file with these values:
# DB_HOST=mysql
# DB_PORT=3306
# DB_DATABASE=task_management
# DB_USERNAME=root
# DB_PASSWORD=root

# Create required directories
mkdir -p storage/framework/{sessions,views,cache}
mkdir -p storage/logs
mkdir -p bootstrap/cache
mkdir -p storage/api-docs

# Create Docker directories
mkdir -p docker/nginx

cd ..
```

### 3. Frontend Setup

```bash
cd frontend

# Create environment file
echo "REACT_APP_API_URL=http://localhost:8000/api" > .env

cd ..
```

### 4. Start Application

```bash
# From project root directory
docker-compose up -d --build
```

**Wait for 30-60 seconds** for all services to start and initialize.

### 5. Generate Laravel Application Key

```bash
docker exec -it task_backend php artisan key:generate
```

### 6. Access the Application

- **Frontend (React)**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **Swagger Documentation**: http://localhost:8000/api/documentation

## API Endpoints

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get specific task |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |

### Sample API Request

```bash
# Create a task
curl -X POST http://localhost:8000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Task",
    "description": "Task description",
    "is_completed": false
  }'
```

## Project Structure

```
task-management/
├── backend/                  # Laravel API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   └── TaskController.php
│   │   │   ├── Requests/
│   │   │   │   └── TaskRequest.php
│   │   │   └── Resources/
│   │   │       └── TaskResource.php
│   │   └── Models/
│   │       └── Task.php
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── docker/
│   │   ├── nginx/
│   │   │   └── default.conf
│   │   └── start.sh
│   ├── routes/
│   │   └── api.php
│   ├── Dockerfile
│   └── .env
├── frontend/                 # React Application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskList.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── index.css
│   ├── Dockerfile
│   └── .env
├── docker-compose.yml
└── README.md
```

## Docker Commands

### Start Services
```bash
docker-compose up -d
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql
```

### Restart Services
```bash
docker-compose restart
```

### Rebuild Containers
```bash
docker-compose up -d --build
```

### Access Container Shell
```bash
# Backend
docker exec -it task_backend bash

# Frontend
docker exec -it task_frontend sh

# MySQL
docker exec -it task_mysql mysql -u root -p
```

## Troubleshooting

### Port Already in Use

If ports 3000, 8000, or 3306 are already in use:

```bash
# Stop conflicting services or change ports in docker-compose.yml
# For example, change "3000:3000" to "3001:3000" for frontend
```

### MySQL Connection Issues

```bash
# Check MySQL is running
docker-compose ps

# Check MySQL logs
docker-compose logs mysql

# Wait longer for MySQL to initialize (first run takes time)
```

### Backend 500 Error

```bash
# Check backend logs
docker-compose logs backend

# Regenerate application key
docker exec -it task_backend php artisan key:generate

# Clear cache
docker exec -it task_backend php artisan config:clear
docker exec -it task_backend php artisan cache:clear
```

### Frontend Not Loading

```bash
# Check frontend logs
docker-compose logs frontend

# Rebuild frontend
docker-compose up -d --build frontend
```

### Permission Issues

```bash
# Fix Laravel storage permissions
docker exec -it task_backend chmod -R 777 storage bootstrap/cache
```

## Development

### Run Migrations

```bash
docker exec -it task_backend php artisan migrate
```

### Seed Database

```bash
docker exec -it task_backend php artisan db:seed
```

### Fresh Migration (Reset Database)

```bash
docker exec -it task_backend php artisan migrate:fresh --seed
```

### Generate Swagger Documentation

```bash
docker exec -it task_backend php artisan l5-swagger:generate
```

### Install New Dependencies

```bash
# Backend (Laravel)
docker exec -it task_backend composer require package-name

# Frontend (React)
docker exec -it task_frontend npm install package-name
```

## Testing

### Test API Endpoints

Use the Swagger documentation at http://localhost:8000/api/documentation to test all endpoints interactively.

Or use curl:

```bash
# Get all tasks
curl http://localhost:8000/api/tasks

# Create task
curl -X POST http://localhost:8000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","description":"Test Description"}'
```

## Technology Stack

### Backend
- Laravel 10.x
- PHP 8.2
- MySQL 8.0
- Swagger/OpenAPI (darkaonline/l5-swagger)
- Nginx

### Frontend
- React 18.x
- Axios
- Tailwind CSS
- JavaScript (ES6+)

### DevOps
- Docker
- Docker Compose

## Sample Data

The application includes a database seeder with 8 sample tasks covering different aspects of the development process. This data is automatically loaded when the backend container starts.

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Task Title",
    "description": "Task Description",
    "is_completed": false,
    "created_at": "2026-01-06T10:00:00.000000Z",
    "updated_at": "2026-01-06T10:00:00.000000Z"
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": {
    "field": ["Validation error message"]
  }
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is open-source and available under the MIT License.

## Support

For issues and questions:
1. Check the Troubleshooting section
2. Review Docker logs
3. Create an issue in the repository

---

**Built with ❤️ using Laravel, React, and Docker**