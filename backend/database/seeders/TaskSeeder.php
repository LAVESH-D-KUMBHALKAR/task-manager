<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Task;

class TaskSeeder extends Seeder
{
    public function run(): void
    {
        $tasks = [
            [
                'title' => 'Setup Development Environment',
                'description' => 'Install Docker, Laravel, and React dependencies',
                'is_completed' => true,
            ],
            [
                'title' => 'Create Database Schema',
                'description' => 'Design and implement the tasks table with migrations',
                'is_completed' => true,
            ],
            [
                'title' => 'Build REST API',
                'description' => 'Implement CRUD endpoints for task management',
                'is_completed' => false,
            ],
            [
                'title' => 'Develop Frontend Components',
                'description' => 'Create React components for task list, form, and actions',
                'is_completed' => false,
            ],
            [
                'title' => 'Add Swagger Documentation',
                'description' => 'Document all API endpoints with OpenAPI specification',
                'is_completed' => false,
            ],
            [
                'title' => 'Implement Error Handling',
                'description' => 'Add comprehensive error handling for API and frontend',
                'is_completed' => false,
            ],
            [
                'title' => 'Create Docker Configuration',
                'description' => 'Setup docker-compose for all services',
                'is_completed' => false,
            ],
            [
                'title' => 'Write Tests',
                'description' => 'Add unit and integration tests for critical features',
                'is_completed' => false,
            ],
        ];

        foreach ($tasks as $task) {
            Task::create($task);
        }
    }
}