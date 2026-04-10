import { formatDistanceToNow, format, isPast, isToday, isTomorrow } from 'date-fns';

export const formatDueDate = (date) => {
  const dueDate = new Date(date);
  if (isToday(dueDate)) return 'Today';
  if (isTomorrow(dueDate)) return 'Tomorrow';
  return format(dueDate, 'MMM d, yyyy');
};

export const formatDueTime = (date) => {
  return format(new Date(date), 'h:mm a');
};

export const formatDueDateTime = (date) => {
  return format(new Date(date), 'MMM d, yyyy • h:mm a');
};

export const getTimeUntilDue = (dueDateTime) => {
  const now = new Date();
  const due = new Date(dueDateTime);

  if (isPast(due)) {
    return {
      isOverdue: true,
      text: formatDistanceToNow(due, { addSuffix: true }),
    };
  }

  return {
    isOverdue: false,
    text: formatDistanceToNow(due, { addSuffix: true }),
  };
};

export const getPriorityColor = (priority) => {
  switch (priority) {
    case 'High':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    case 'Medium':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    case 'Low':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  }
};

export const isTaskOverdue = (dueDateTime, completed) => {
  if (completed) return false;
  return new Date() > new Date(dueDateTime);
};
