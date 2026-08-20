import mongoose from 'mongoose';
import Task from '../models/Task.js';

function normalizeTaskInput(body) {
  return {
    title: body.title?.trim(),
    description: body.description?.trim() || '',
    status: body.status || 'Todo',
    priority: body.priority || 'Medium',
    dueDate: body.dueDate || null
  };
}

export async function listTasks(req, res) {
  const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 8, 1), 50);
  const { status, priority, search } = req.query;
  const sortBy = ['dueDate', 'priority', 'createdAt', 'title'].includes(req.query.sortBy) ? req.query.sortBy : 'createdAt';
  const order = req.query.order === 'asc' ? 1 : -1;

  const filter = { user: req.user._id };
  if (status && ['Todo', 'In Progress', 'Done'].includes(status)) filter.status = status;
  if (priority && ['Low', 'Medium', 'High'].includes(priority)) filter.priority = priority;
  if (search?.trim()) filter.title = { $regex: search.trim(), $options: 'i' };

  const [tasks, total] = await Promise.all([
    Task.find(filter).sort({ [sortBy]: order }).skip((page - 1) * limit).limit(limit).lean(),
    Task.countDocuments(filter)
  ]);

  res.json({ tasks, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}

export async function getTask(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid task id' });
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ task });
}

export async function createTask(req, res) {
  const input = normalizeTaskInput(req.body);
  if (!input.title) return res.status(400).json({ message: 'Task title is required' });

  const task = await Task.create({ ...input, user: req.user._id });
  res.status(201).json({ task });
}

export async function updateTask(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid task id' });

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    normalizeTaskInput(req.body),
    { new: true, runValidators: true }
  );
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ task });
}

export async function deleteTask(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid task id' });
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Task deleted successfully' });
}

export async function updateTaskStatus(req, res) {
  const { status } = req.body;
  if (!['Todo', 'In Progress', 'Done'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { status },
    { new: true, runValidators: true }
  );
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ task });
}
