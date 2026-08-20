import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { title: '', description: '', status: 'Todo', priority: 'Medium', dueDate: '' };

export default function TaskForm({ task, onClose, onSubmit, saving }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    setForm(task ? { ...task, dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '' } : empty);
  }, [task]);

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="task-form-title">
        <div className="modal-header"><div><p className="eyebrow">TASK</p><h2 id="task-form-title">{task ? 'Edit task' : 'Create task'}</h2></div><button className="icon-button" onClick={onClose}><X /></button></div>
        <form onSubmit={submit} className="form-grid">
          <label className="field full"><span>Title *</span><input name="title" value={form.title} onChange={change} placeholder="e.g. Finish landing page" maxLength="120" required autoFocus /></label>
          <label className="field full"><span>Description</span><textarea name="description" value={form.description} onChange={change} placeholder="Add useful context..." rows="4" maxLength="1000" /></label>
          <label className="field"><span>Status</span><select name="status" value={form.status} onChange={change}><option>Todo</option><option>In Progress</option><option>Done</option></select></label>
          <label className="field"><span>Priority</span><select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select></label>
          <label className="field full"><span>Due date</span><input type="date" name="dueDate" value={form.dueDate || ''} onChange={change} /></label>
          <div className="modal-actions full"><button type="button" className="button secondary" onClick={onClose}>Cancel</button><button type="submit" className="button primary" disabled={saving}>{saving ? 'Saving...' : task ? 'Save changes' : 'Create task'}</button></div>
        </form>
      </section>
    </div>
  );
}
