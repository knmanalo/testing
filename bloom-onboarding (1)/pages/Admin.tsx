import React, { useState } from 'react';
import { Sparkles, Plus, Loader2, Save } from 'lucide-react';
import { generateOnboardingTasks } from '../services/geminiService';
import { Task } from '../types';

interface AdminProps {
  onAddTasks: (tasks: Task[]) => void;
}

export const Admin: React.FC<AdminProps> = ({ onAddTasks }) => {
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedTasks, setGeneratedTasks] = useState<Task[]>([]);
  const [saved, setSaved] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role || !department) return;
    
    setLoading(true);
    setGeneratedTasks([]);
    setSaved(false);

    try {
      const tasks = await generateOnboardingTasks(role, department);
      setGeneratedTasks(tasks);
    } catch (err) {
      console.error(err);
      alert("Failed to generate plan. Check API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    onAddTasks(generatedTasks);
    setSaved(true);
    setGeneratedTasks([]);
    setRole('');
    setDepartment('');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin: Onboarding Plan Creator</h1>
        <p className="text-slate-500 mt-1">Use AI to generate a tailored onboarding checklist for any role.</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Role Title</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. Engineering"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading || !role || !department}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-6 py-2.5 rounded-lg font-medium hover:from-indigo-700 hover:to-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
              Generate Plan with AI
            </button>
          </div>
        </form>
      </div>

      {generatedTasks.length > 0 && (
        <div className="space-y-4 animate-fade-in">
           <div className="flex items-center justify-between">
             <h2 className="text-lg font-bold text-slate-900">Preview Plan ({generatedTasks.length} tasks)</h2>
             <button
               onClick={handleSave}
               className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700"
             >
               <Save size={18} />
               Apply to Current User
             </button>
           </div>
           
           <div className="space-y-3">
             {generatedTasks.map((task) => (
               <div key={task.id} className="bg-white p-4 rounded-lg border border-slate-200 flex gap-4">
                 <div className="p-2 bg-indigo-50 text-indigo-600 rounded h-fit">
                    <Plus size={16} />
                 </div>
                 <div>
                   <h4 className="font-semibold text-slate-900">{task.title}</h4>
                   <p className="text-sm text-slate-600 mt-1">{task.description}</p>
                   <span className="inline-block mt-2 text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">
                     {task.category}
                   </span>
                 </div>
               </div>
             ))}
           </div>
        </div>
      )}

      {saved && (
        <div className="p-4 bg-green-50 text-green-700 rounded-lg border border-green-200 text-center">
          Successfully added tasks to the user's plan!
        </div>
      )}
    </div>
  );
};
