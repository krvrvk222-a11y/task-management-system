import { CheckCircle2, CircleDashed, ListTodo, Timer } from 'lucide-react';

export default function Stats({ data }) {
  const cards = [
    { label: 'Total tasks', value: data.total, icon: ListTodo },
    { label: 'Completed', value: data.completed, icon: CheckCircle2 },
    { label: 'Pending', value: data.pending, icon: CircleDashed },
    { label: 'Completion', value: `${data.completionPercentage}%`, icon: Timer }
  ];

  return <div className="stats-grid">{cards.map(({ label, value, icon: Icon }) => <div className="stat-card" key={label}><div className="stat-icon"><Icon size={20}/></div><div><span>{label}</span><strong>{value}</strong></div></div>)}</div>;
}
