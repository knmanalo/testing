import React from 'react';
import { Task, TaskCategory, TaskStatus } from '../types';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

interface TasksProps {
  tasks: Task[];
  toggleTask: (id: string) => void;
}

interface TaskGroupProps {
  title: string;
  tasks: Task[];
  toggleTask: (id: string) => void;
}

const TaskGroup: React.FC<TaskGroupProps> = ({ title, tasks, toggleTask }) => {
  if (tasks.length === 0) return null;

  return (
    <div className="mb-8">
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        {title}
        <span className="text-xs font-normal text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
          {tasks.filter(t => t.status === TaskStatus.COMPLETED).length}/{tasks.length}
        </span>
      </h3>
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
        {tasks.map(task => (
          <div
            key={task.id}
            className={`p-4 flex gap-4 hover:bg-slate-50 transition-colors cursor-pointer group ${
              task.status === TaskStatus.COMPLETED ? 'bg-slate-50/50' : ''
            }`}
            onClick={() => toggleTask(task.id)}
          >
            <div className={`mt-1 text-slate-400 group-hover:text-primary-500 transition-colors ${
              task.status === TaskStatus.COMPLETED ? 'text-primary-600' : ''
            }`}>
              {task.status === TaskStatus.COMPLETED ? <CheckCircle2 size={24} /> : <Circle size={24} />}
            </div>
            <div className="flex-1">
              <h4 className={`font-medium text-slate-900 ${
                task.status === TaskStatus.COMPLETED ? 'line-through text-slate-400' : ''
              }`}>
                {task.title}
              </h4>
              {task.description && (
                <p className="text-sm text-slate-500 mt-1">{task.description}</p>
              )}
              {task.dueDate && (
                 <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                   <Clock size={12} />
                   <span>Due {task.dueDate}</span>
                 </div>
              )}
            </div>
            <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity">
               <button className="text-xs font-semibold text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full">
                 {task.status === TaskStatus.COMPLETED ? 'Mark Incomplete' : 'Mark Complete'}
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Tasks: React.FC<TasksProps> = ({ tasks, toggleTask }) => {
  const categories = [TaskCategory.BEFORE_DAY_ONE, TaskCategory.WEEK_ONE, TaskCategory.MONTH_ONE];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Your Onboarding Plan</h1>
          <p className="text-slate-500 mt-1">Complete these steps to get fully up and running.</p>
        </div>
      </div>

      {categories.map(cat => (
        <TaskGroup
          key={cat}
          title={cat}
          tasks={tasks.filter(t => t.category === cat)}
          toggleTask={toggleTask}
        />
      ))}

      {tasks.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border border-slate-200 border-dashed">
          <p className="text-slate-500">No tasks assigned yet.</p>
        </div>
      )}
    </div>
  );
};