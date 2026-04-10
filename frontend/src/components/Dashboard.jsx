import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { TaskContext } from '../context/TaskContext';
import { useAuth } from '../hooks/useAuth';
import { useAlarm } from '../hooks/useAlarm';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import FilterBar from './FilterBar';
import AlarmNotification from './AlarmNotification';
import PWAInstallPrompt from './PWAInstallPrompt';
import { format } from 'date-fns';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { tasks, loading, fetchTasks } = useContext(TaskContext);
  const { alarmTasks, isAlarmActive, stopAlarm, dismissTask, snoozeTaskAlarm } = useAlarm();

  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true' || false;
  });
  const [currentTime, setCurrentTime] = useState(new Date());

  // Load tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Handle dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  // Filter and search tasks
  const getFilteredTasks = () => {
    let filtered = tasks;

    // Apply filter
    if (filter === 'Completed') {
      filtered = filtered.filter((t) => t.completed);
    } else if (filter === 'Pending') {
      filtered = filtered.filter((t) => !t.completed);
    }

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query)
      );
    }

    // Sort by due date
    return filtered.sort((a, b) => new Date(a.dueDateTime) - new Date(b.dueDateTime));
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/login');
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setEditingTask(null);
    setShowForm(false);
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Task Manager</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Welcome back, {user?.name}!
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
                  title="Toggle dark mode"
                >
                  {darkMode ? '☀️' : '🌙'}
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* Real-time Clock */}
            <div className="flex items-center justify-between bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-4 text-white">
              <div>
                <p className="text-sm opacity-90">Current Time</p>
                <p className="text-4xl font-bold font-mono tracking-wider">
                  {format(currentTime, 'HH:mm:ss')}
                </p>
                <p className="text-sm opacity-90 mt-1">
                  {format(currentTime, 'EEEE, MMMM d, yyyy')}
                </p>
              </div>
              <div className="text-6xl">🕐</div>
            </div>
          </div>
        </header>

        {/* Alarm Notification */}
        {isAlarmActive && (
          <AlarmNotification
            tasks={alarmTasks}
            onStop={stopAlarm}
            onDismiss={dismissTask}
            onSnooze={snoozeTaskAlarm}
          />
        )}

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 py-8">
          {/* New Task Button */}
          <button
            onClick={() => setShowForm(true)}
            className="mb-6 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition shadow-lg hover:shadow-xl"
          >
            ✨ Create New Task
          </button>

          {/* Filter Bar */}
          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {/* Tasks List */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400">Loading tasks...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400">
                {tasks.length === 0
                  ? 'No tasks yet! Create one to get started.'
                  : 'No tasks match your filters.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={handleEditTask}
                />
              ))}
            </div>
          )}

          {/* Task Stats */}
          {tasks.length > 0 && (
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 text-center">
                <p className="text-2xl font-bold text-blue-500">{tasks.length}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 text-center">
                <p className="text-2xl font-bold text-green-500">{tasks.filter((t) => t.completed).length}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 text-center">
                <p className="text-2xl font-bold text-red-500">
                  {tasks.filter((t) => !t.completed && new Date(t.dueDateTime) < new Date()).length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Overdue</p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Task Form Modal */}
      {showForm && <TaskForm task={editingTask} onClose={handleCloseForm} />}

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
    </div>
  );
}
