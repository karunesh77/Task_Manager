import Task from '../models/Task.js';

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id }).sort({ dueDateTime: 1 });
    res.status(200).json({ success: true, tasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, priority, dueDateTime } = req.body;

    // Validation
    if (!title || !dueDateTime) {
      return res.status(400).json({ message: 'Title and due date/time are required' });
    }

    const task = await Task.create({
      userId: req.user.id,
      title,
      description,
      priority: priority || 'Medium',
      dueDateTime: new Date(dueDateTime),
    });

    res.status(201).json({ success: true, task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, priority, dueDateTime, completed, notified } = req.body;

    let task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check ownership
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    // Update fields
    if (title) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority) task.priority = priority;
    if (dueDateTime) task.dueDateTime = new Date(dueDateTime);
    if (completed !== undefined) task.completed = completed;
    if (notified !== undefined) task.notified = notified;

    // Reset notified flag if task is uncompleted
    if (completed === false) {
      task.notified = false;
      task.snoozedUntil = null;
    }

    task = await task.save();

    res.status(200).json({ success: true, task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check ownership
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this task' });
    }

    await Task.deleteOne({ _id: id });

    res.status(200).json({ success: true, message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const markTaskComplete = async (req, res) => {
  try {
    const { id } = req.params;

    let task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check ownership
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    task.completed = true;
    task.notified = false; // Reset alarm
    task.snoozedUntil = null;
    task = await task.save();

    res.status(200).json({ success: true, task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const snoozeTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { minutes = 5 } = req.body;

    let task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check ownership
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    const snoozedUntil = new Date(Date.now() + minutes * 60 * 1000);
    task.snoozedUntil = snoozedUntil;
    task.notified = false; // Reset so alarm can trigger again after snooze
    task = await task.save();

    res.status(200).json({ success: true, task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
