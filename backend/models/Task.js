import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    dueDateTime: {
      type: Date,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    notified: {
      type: Boolean,
      default: false,
    },
    snoozedUntil: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// Index for faster queries on userId and dueDateTime
taskSchema.index({ userId: 1, dueDateTime: 1 });
taskSchema.index({ userId: 1, completed: 1 });

export default mongoose.model('Task', taskSchema);
