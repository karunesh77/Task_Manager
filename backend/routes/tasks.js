import express from 'express';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  markTaskComplete,
  snoozeTask,
} from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get('/', getTasks);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.patch('/:id/complete', markTaskComplete);
router.patch('/:id/snooze', snoozeTask);

export default router;
