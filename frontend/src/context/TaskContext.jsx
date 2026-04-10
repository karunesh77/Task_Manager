import React, { createContext, useState, useCallback } from 'react';
import api from '../utils/api.js';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/tasks');
      setTasks(response.data.tasks || []);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (taskData) => {
    try {
      const response = await api.post('/tasks', taskData);
      setTasks([...tasks, response.data.task]);
      return response.data.task;
    } catch (err) {
      throw err.response?.data?.message || 'Failed to create task';
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const response = await api.put(`/tasks/${id}`, taskData);
      setTasks(tasks.map((t) => (t._id === id ? response.data.task : t)));
      return response.data.task;
    } catch (err) {
      throw err.response?.data?.message || 'Failed to update task';
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      throw err.response?.data?.message || 'Failed to delete task';
    }
  };

  const markComplete = async (id) => {
    try {
      const response = await api.patch(`/tasks/${id}/complete`);
      setTasks(tasks.map((t) => (t._id === id ? response.data.task : t)));
      return response.data.task;
    } catch (err) {
      throw err.response?.data?.message || 'Failed to mark task complete';
    }
  };

  const snoozeTask = async (id, minutes = 5) => {
    try {
      const response = await api.patch(`/tasks/${id}/snooze`, { minutes });
      setTasks(tasks.map((t) => (t._id === id ? response.data.task : t)));
      return response.data.task;
    } catch (err) {
      throw err.response?.data?.message || 'Failed to snooze task';
    }
  };

  const getOverdueTasks = () => {
    const now = new Date();
    return tasks.filter((task) => {
      if (task.completed) return false;
      const dueDate = new Date(task.dueDateTime);
      const snoozedUntil = task.snoozedUntil ? new Date(task.snoozedUntil) : null;
      // Don't show as overdue if snoozed and snooze time hasn't passed
      if (snoozedUntil && now < snoozedUntil) return false;
      return dueDate <= now;
    });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        fetchTasks,
        createTask,
        updateTask,
        deleteTask,
        markComplete,
        snoozeTask,
        getOverdueTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
