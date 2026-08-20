import { CalendarDays, Check, Edit3, MoreHorizontal, Trash2 } from 'lucide-react';
import { useState } from 'react';

const priorityClass = { Low: 'low', Medium: 'medium', High: 'high' };

export default function TaskCard({ task, onEdit, onDelete, onStatus }) {
  const [menu, setMenu] = useState(false);
  const overdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Done';

  return (
    <article className={`task-card ${task.status === 'Done' ? 'completed' : ''}`}>
      <div className="task-card-top">
        <span className={`priority ${priorityClass[task.priority]}`}>{task.priority}</span>
        <div className="menu-wrap">
          <button className="icon-button small" onClick={() => setMenu((value) => !value)}><MoreHorizontal size={17} /></button>
          {menu && <div className="task-menu"><button onClick={() => { setMenu(false); onEdit(task); }}><Edit3 size={15}/> Edit</button><button className="danger-text" onClick={() => { setMenu(false); onDelete(task); }}><Trash2 size={15}/> Delete</button></div>}
        </div>
      </div>
      <h3>{task.title}</h3>
      {task.description && <p>{task.description}</p>}
      <div className="task-meta"><span className={overdue ? 'overdue' : ''}><CalendarDays size={15}/>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</span><span className={`status status-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span></div>
      <button className="complete-button" onClick={() => onStatus(task, task.status === 'Done' ? 'Todo' : 'Done')}><span className={`check-circle ${task.status === 'Done' ? 'checked' : ''}`}>{task.status === 'Done' && <Check size={13}/>}</span>{task.status === 'Done' ? 'Mark as active' : 'Mark complete'}</button>
    </article>
  );
}
