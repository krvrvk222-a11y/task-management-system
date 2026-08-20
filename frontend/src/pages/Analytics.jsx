import { useEffect, useState } from 'react';
import { BarChart, Bar, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import api from '../services/api';

export default function Analytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { api.get('/analytics/summary').then((response) => setData(response.data)).catch((err) => setError(err.response?.data?.message || 'Could not load analytics')); }, []);

  if (error) return <section className="page"><div className="error-box">{error}</div></section>;
  if (!data) return <section className="page"><div className="empty-state"><div className="spinner"/>Loading analytics...</div></section>;

  const statusData = Object.entries(data.byStatus).map(([name, value]) => ({ name, value }));
  const priorityData = Object.entries(data.byPriority).map(([name, value]) => ({ name, value }));
  const colors = ['#5b5bd6', '#f59e0b', '#10b981'];

  return <section className="page"><div className="page-heading"><div><p className="eyebrow">INSIGHTS</p><h2>Task analytics</h2><p>A quick read on your workload and completion rate.</p></div></div><div className="analytics-grid"><div className="chart-card"><div className="card-heading"><div><h3>Tasks by status</h3><p>Current workflow distribution</p></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={105} innerRadius={65} paddingAngle={4}>{statusData.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]}/>)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div><div className="legend">{statusData.map((item, index) => <span key={item.name}><i style={{ background: colors[index % colors.length] }}/>{item.name}: <strong>{item.value}</strong></span>)}</div></div><div className="chart-card"><div className="card-heading"><div><h3>Tasks by priority</h3><p>Where your attention is concentrated</p></div></div><div className="chart bar"><ResponsiveContainer width="100%" height="100%"><BarChart data={priorityData}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name"/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="value" radius={[8,8,0,0]} fill="#5b5bd6"/></BarChart></ResponsiveContainer></div></div></div><div className="upcoming-card"><div className="card-heading"><div><h3>Upcoming deadlines</h3><p>Open tasks with a due date</p></div></div>{data.upcoming.length ? <div className="upcoming-list">{data.upcoming.map((task) => <div className="upcoming-item" key={task._id}><div><strong>{task.title}</strong><span>{task.priority} priority</span></div><time>{new Date(task.dueDate).toLocaleDateString()}</time></div>)}</div> : <div className="empty-inline">No upcoming deadlines 🎉</div>}</div></section>;
}
