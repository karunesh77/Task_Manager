import React, { useEffect } from 'react';
import { formatDueDateTime } from '../utils/formatters';

export default function AlarmNotification({ tasks, onStop, onDismiss, onSnooze }) {
  useEffect(() => {
    // Vibrate if supported
    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200, 100, 200]);
    }
  }, []);

  if (!tasks || tasks.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md animate-in slide-in-from-top">
      <div className="bg-red-50 dark:bg-red-900 border-2 border-red-400 dark:border-red-700 rounded-lg shadow-2xl p-4 alarm-active">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-bounce">🔔</span>
            <div>
              <h3 className="font-bold text-red-900 dark:text-red-200">OVERDUE TASKS!</h3>
              <p className="text-sm text-red-700 dark:text-red-300">
                {tasks.length} task{tasks.length > 1 ? 's' : ''} overdue
              </p>
            </div>
          </div>
          <button
            onClick={onStop}
            className="text-red-600 dark:text-red-300 hover:text-red-800 dark:hover:text-red-100 font-bold text-xl"
          >
            ✕
          </button>
        </div>

        <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white dark:bg-gray-800 p-2 rounded border border-red-200 dark:border-red-700"
            >
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                {task.title}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Due: {formatDueDateTime(task.dueDateTime)}
              </p>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={onStop}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-3 rounded text-sm transition"
          >
            Stop Alarm
          </button>
          <button
            onClick={() => onSnooze(tasks[0]._id, 5)}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-3 rounded text-sm transition"
          >
            Snooze 5min
          </button>
          <button
            onClick={() => onDismiss(tasks[0]._id)}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-3 rounded text-sm transition"
          >
            Complete
          </button>
        </div>
      </div>
    </div>
  );
}
