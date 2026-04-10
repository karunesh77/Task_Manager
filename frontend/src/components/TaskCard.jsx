import React, { useContext } from 'react';
import toast from 'react-hot-toast';
import { TaskContext } from '../context/TaskContext';
import { formatDueDate, formatDueTime, getTimeUntilDue, getPriorityColor, isTaskOverdue } from '../utils/formatters';

export default function TaskCard({ task, onEdit }) {
  const { deleteTask, markComplete } = useContext(TaskContext);
  const [deleting, setDeleting] = React.useState(false);
  const [completing, setCompleting] = React.useState(false);
  const [countdown, setCountdown] = React.useState('');

  // Real-time countdown timer
  React.useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const dueDate = new Date(task.dueDateTime);
      const diff = dueDate - now;

      if (task.completed) {
        setCountdown('✓ Completed');
        return;
      }

      if (diff <= 0) {
        setCountdown('⏰ OVERDUE');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      if (days > 0) {
        setCountdown(`${days}d ${hours}h`);
      } else if (hours > 0) {
        setCountdown(`${hours}h ${minutes}m`);
      } else if (minutes > 0) {
        setCountdown(`${minutes}m ${seconds}s`);
      } else {
        setCountdown(`${seconds}s`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [task.dueDateTime, task.completed]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      setDeleting(true);
      await deleteTask(task._id);
      toast.success('Task deleted');
    } catch (error) {
      toast.error(error || 'Failed to delete task');
    } finally {
      setDeleting(false);
    }
  };

  const handleComplete = async () => {
    try {
      setCompleting(true);
      await markComplete(task._id);
      toast.success('Task completed!');
    } catch (error) {
      toast.error(error || 'Failed to complete task');
    } finally {
      setCompleting(false);
    }
  };

  const timeInfo = getTimeUntilDue(task.dueDateTime);
  const isOverdue = isTaskOverdue(task.dueDateTime, task.completed);

  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-lg shadow p-4 transition ${
        isOverdue
          ? 'border-2 border-red-500 dark:border-red-600 bg-red-50 dark:bg-red-900/20'
          : 'border border-gray-200 dark:border-gray-700'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleComplete}
          disabled={completing}
          className="mt-1 w-5 h-5 text-blue-500 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer disabled:opacity-50"
        />

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold text-gray-900 dark:text-white break-words ${
              task.completed ? 'line-through text-gray-500 dark:text-gray-400' : ''
            }`}
          >
            {task.title}
          </h3>

          {task.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{task.description}</p>
          )}

          <div className="space-y-2 mt-3">
            <div className="flex flex-wrap items-center gap-2">
              {/* Priority Badge */}
              <span className={`text-xs font-medium px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
                {task.priority}
              </span>

              {/* Countdown Timer Badge - Real-time */}
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                task.completed
                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  : isOverdue
                  ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 animate-pulse'
                  : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
              }`}>
                ⏱️ {countdown}
              </span>
            </div>

            {/* Due Date */}
            <div className={`text-xs flex items-center gap-1 ${isOverdue ? 'text-red-600 dark:text-red-400 font-semibold' : 'text-gray-600 dark:text-gray-400'}`}>
              📅 {formatDueDate(task.dueDateTime)} at {formatDueTime(task.dueDateTime)}
            </div>

            {/* Time Status */}
            <div className={`text-xs font-medium ${timeInfo.isOverdue ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
              {isOverdue && '⏰ '}
              {timeInfo.text}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-blue-500 transition"
            title="Edit task"
          >
            ✏️
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-red-500 disabled:opacity-50 transition"
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
