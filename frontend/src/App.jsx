import React, { useState, useEffect } from 'react';
import { taskService } from './services/api';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import ConfirmDialog from './components/ConfirmDialog';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, task: null });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await taskService.getAllTasks();
      if (response.success) {
        setTasks(response.data);
      }
    } catch (err) {
      setError('Failed to load tasks. Please try again.');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const response = await taskService.createTask(taskData);
      if (response.success) {
        setTasks(prev => [response.data, ...prev]);
      }
    } catch (err) {
      alert('Failed to create task. Please try again.');
      console.error('Error creating task:', err);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const response = await taskService.updateTask(editingTask.id, taskData);
      if (response.success) {
        setTasks(prev => prev.map(t => t.id === editingTask.id ? response.data : t));
        setShowEditModal(false);
        setEditingTask(null);
      }
    } catch (err) {
      alert('Failed to update task. Please try again.');
      console.error('Error updating task:', err);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const response = await taskService.updateTask(task.id, {
        ...task,
        is_completed: !task.is_completed,
      });
      if (response.success) {
        setTasks(prev => prev.map(t => t.id === task.id ? response.data : t));
      }
    } catch (err) {
      alert('Failed to update task status. Please try again.');
      console.error('Error toggling task:', err);
    }
  };

  const handleDeleteTask = async () => {
    try {
      const response = await taskService.deleteTask(deleteConfirm.task.id);
      if (response.success) {
        setTasks(prev => prev.filter(t => t.id !== deleteConfirm.task.id));
        setDeleteConfirm({ isOpen: false, task: null });
      }
    } catch (err) {
      alert('Failed to delete task. Please try again.');
      console.error('Error deleting task:', err);
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setShowEditModal(true);
  };

  const handleDeleteClick = (task) => {
    setDeleteConfirm({ isOpen: true, task });
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.is_completed).length,
    pending: tasks.filter(t => !t.is_completed).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Task Management</h1>
          <p className="text-gray-600">Organize your tasks efficiently</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
            <p className="text-sm text-gray-600">Total Tasks</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
            <p className="text-sm text-gray-600">Completed</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-2xl font-bold text-orange-600">{stats.pending}</p>
            <p className="text-sm text-gray-600">Pending</p>
          </div>
        </div>

        {/* Add Task Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Task</h2>
          <TaskForm onSubmit={handleCreateTask} />
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center space-x-2 mb-6">
          {['all', 'pending', 'completed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            {filter === 'all' && 'All Tasks'}
            {filter === 'completed' && 'Completed Tasks'}
            {filter === 'pending' && 'Pending Tasks'}
          </h2>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading tasks...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 mb-4">{error}</p>
              <button
                onClick={fetchTasks}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Retry
              </button>
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              filter={filter}
              onToggle={handleToggleComplete}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
            />
          )}
        </div>

        {/* Edit Modal */}
        {showEditModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Edit Task</h2>
              <TaskForm
                task={editingTask}
                onSubmit={handleUpdateTask}
                onCancel={() => {
                  setShowEditModal(false);
                  setEditingTask(null);
                }}
              />
            </div>
          </div>
        )}

        {/* Delete Confirmation */}
        <ConfirmDialog
          isOpen={deleteConfirm.isOpen}
          title="Delete Task"
          message={`Are you sure you want to delete "${deleteConfirm.task?.title}"? This action cannot be undone.`}
          onConfirm={handleDeleteTask}
          onCancel={() => setDeleteConfirm({ isOpen: false, task: null })}
        />
      </div>
    </div>
  );
}

export default App;