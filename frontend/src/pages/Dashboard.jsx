import { useCallback, useEffect, useState } from 'react';
import { Filter, Plus, Search, SlidersHorizontal } from 'lucide-react';
import api from '../services/api';
import Stats from '../components/Stats';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

const initialAnalytics = { total: 0, completed: 0, pending: 0, completionPercentage: 0 };

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [analytics, setAnalytics] = useState(initialAnalytics);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [filters, setFilters] = useState({ search: '', status: '', priority: '', sortBy: 'createdAt', order: 'desc' });
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const params = { ...filters, page, limit: 8 };
      const [taskResponse, analyticsResponse] = await Promise.all([api.get('/tasks', { params }), api.get('/analytics/summary')]);
      setTasks(taskResponse.data.tasks);
      setPagination(taskResponse.data.pagination);
      setAnalytics(analyticsResponse.data);
    } catch (err) { setError(err.response?.data?.message || 'Could not load tasks'); }
    finally { setLoading(false); }
  }, [filters, page]);

  useEffect(() => { load(); }, [load]);

  function changeFilter(event) { setPage(1); setFilters((current) => ({ ...current, [event.target.name]: event.target.value })); }

  async function saveTask(values) {
    setSaving(true);
    try {
      if (editing) await api.put(`/tasks/${editing._id}`, values); else await api.post('/tasks', values);
      setFormOpen(false); setEditing(null); await load();
    } catch (err) { setError(err.response?.data?.message || 'Could not save task'); }
    finally { setSaving(false); }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete “${task.title}”?`)) return;
    try { await api.delete(`/tasks/${task._id}`); await load(); }
    catch (err) { setError(err.response?.data?.message || 'Could not delete task'); }
  }

  async function updateStatus(task, status) {
    try { await api.patch(`/tasks/${task._id}/status`, { status }); await load(); }
    catch (err) { setError(err.response?.data?.message || 'Could not update task'); }
  }

  return <section className="page">
    <div className="page-heading"><div><p className="eyebrow">OVERVIEW</p><h2>Your task board</h2><p>Stay on top of what matters today.</p></div><button className="button primary" onClick={() => { setEditing(null); setFormOpen(true); }}><Plus size={18}/> New task</button></div>
    <Stats data={analytics}/>
    <div className="toolbar"><div className="search-wrap"><Search size={17}/><input name="search" value={filters.search} onChange={changeFilter} placeholder="Search tasks by title..." /></div><div className="filter-group"><select name="status" value={filters.status} onChange={changeFilter}><option value="">All statuses</option><option>Todo</option><option>In Progress</option><option>Done</option></select><select name="priority" value={filters.priority} onChange={changeFilter}><option value="">All priorities</option><option>Low</option><option>Medium</option><option>High</option></select><select name="sortBy" value={filters.sortBy} onChange={changeFilter}><option value="createdAt">Newest</option><option value="dueDate">Due date</option><option value="priority">Priority</option><option value="title">Title</option></select><button className="icon-button" title="Toggle sort order" onClick={() => { setPage(1); setFilters((current) => ({ ...current, order: current.order === 'asc' ? 'desc' : 'asc' })); }}><SlidersHorizontal size={17}/></button></div></div>
    {error && <div className="error-box page-error">{error}</div>}
    {loading ? <div className="empty-state"><div className="spinner"/>Loading tasks...</div> : tasks.length === 0 ? <div className="empty-state"><Filter size={28}/><h3>No tasks found</h3><p>Try changing your filters or create a new task.</p><button className="button primary" onClick={() => { setEditing(null); setFormOpen(true); }}>Create your first task</button></div> : <div className="task-grid">{tasks.map((task) => <TaskCard key={task._id} task={task} onEdit={(item) => { setEditing(item); setFormOpen(true); }} onDelete={deleteTask} onStatus={updateStatus}/>)}</div>}
    {pagination.pages > 1 && <div className="pagination"><button disabled={page === 1} onClick={() => setPage((value) => value - 1)}>Previous</button><span>Page {page} of {pagination.pages}</span><button disabled={page === pagination.pages} onClick={() => setPage((value) => value + 1)}>Next</button></div>}
    {formOpen && <TaskForm task={editing} onClose={() => { setFormOpen(false); setEditing(null); }} onSubmit={saveTask} saving={saving}/>} 
  </section>;
}
