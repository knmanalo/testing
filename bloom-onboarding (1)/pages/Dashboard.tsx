import React from 'react';
import { CheckCircle2, Clock, Calendar, MessageSquare, FileText } from 'lucide-react';
import { StatCard, ProgressBar } from '../components/Widgets';
import { Link } from 'react-router-dom';
import { Task, TaskStatus, Document } from '../types';

interface DashboardProps {
  tasks: Task[];
  documents: Document[];
}

export const Dashboard: React.FC<DashboardProps> = ({ tasks, documents }) => {
  const completedTasks = tasks.filter(t => t.status === TaskStatus.COMPLETED).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const nextUp = tasks.find(t => t.status === TaskStatus.PENDING);
  
  const pendingDocs = documents.filter(d => d.status === 'PENDING').length;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary-800 to-primary-600 rounded-2xl p-8 text-white shadow-lg">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome aboard, Alex! 👋</h1>
          <p className="text-primary-100 max-w-xl text-lg">
            We're thrilled to have you join the Product Design team. Let's get you set up for success with your onboarding journey.
          </p>
          <div className="mt-8 flex gap-4">
            <Link to="/tasks" className="bg-white text-primary-700 px-6 py-2.5 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
              Go to My Plan
            </Link>
            <Link to="/resources" className="bg-primary-700/50 backdrop-blur text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-primary-700/70 transition-colors">
              Ask AI Helper
            </Link>
          </div>
        </div>
        {/* Decorative circle */}
        <div className="absolute right-0 top-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Tasks Completed" value={`${completedTasks}/${totalTasks}`} icon={CheckCircle2} trend={`${progress}% Done`} trendUp={true} />
        <StatCard 
          label="Documents Pending" 
          value={pendingDocs} 
          icon={FileText} 
          trend={pendingDocs > 0 ? "Action Required" : "All Signed"} 
          trendUp={pendingDocs === 0} 
        />
        <StatCard label="Team Members" value="12" icon={Calendar} trend="+2 New" trendUp={true} />
        <StatCard label="Unread Resources" value="3" icon={MessageSquare} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Next Task */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900">Current Progress</h2>
              <span className="text-sm font-medium text-slate-500">{progress}% Complete</span>
            </div>
            <ProgressBar progress={progress} />
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Up Next</h3>
              {nextUp ? (
                <div className="flex items-start gap-4 p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="mt-1">
                    <div className="w-5 h-5 rounded border-2 border-slate-300"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{nextUp.title}</h4>
                    <p className="text-sm text-slate-600 mt-1">{nextUp.description || "No description provided."}</p>
                    <div className="mt-3">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {nextUp.category}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-lg">
                  All caught up! 🎉
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Contacts */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Your Onboarding Buddies</h2>
          <div className="space-y-4">
             {[
               { name: "Sarah Miller", role: "Manager", img: "https://picsum.photos/id/64/100/100" },
               { name: "David Kim", role: "Onboarding Buddy", img: "https://picsum.photos/id/91/100/100" },
               { name: "IT Support", role: "Help Desk", img: "https://picsum.photos/id/338/100/100" }
             ].map((person, i) => (
               <div key={i} className="flex items-center gap-3">
                 <img src={person.img} alt={person.name} className="w-10 h-10 rounded-full" />
                 <div>
                   <p className="text-sm font-semibold text-slate-900">{person.name}</p>
                   <p className="text-xs text-slate-500">{person.role}</p>
                 </div>
                 <button className="ml-auto text-primary-600 text-xs font-medium hover:underline">
                   Message
                 </button>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};