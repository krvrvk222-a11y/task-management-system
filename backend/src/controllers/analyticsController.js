import Task from '../models/Task.js';

export async function summary(req, res) {
  const user = req.user._id;

  const [counts, priorities, upcoming] = await Promise.all([
    Task.aggregate([
      { $match: { user } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]),
    Task.aggregate([
      { $match: { user } },
      { $group: { _id: '$priority', count: { $sum: 1 } } }
    ]),
    Task.find({ user, status: { $ne: 'Done' }, dueDate: { $ne: null } })
      .sort({ dueDate: 1 })
      .limit(5)
      .lean()
  ]);

  const byStatus = { Todo: 0, 'In Progress': 0, Done: 0 };
  counts.forEach((item) => { byStatus[item._id] = item.count; });

  const byPriority = { Low: 0, Medium: 0, High: 0 };
  priorities.forEach((item) => { byPriority[item._id] = item.count; });

  const total = Object.values(byStatus).reduce((sum, value) => sum + value, 0);
  const completed = byStatus.Done;

  res.json({
    total,
    completed,
    pending: total - completed,
    completionPercentage: total ? Math.round((completed / total) * 100) : 0,
    byStatus,
    byPriority,
    upcoming
  });
}
