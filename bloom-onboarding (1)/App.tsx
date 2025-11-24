import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Tasks } from './pages/Tasks';
import { Team } from './pages/Team';
import { Resources } from './pages/Resources';
import { Admin } from './pages/Admin';
import { Documents } from './pages/Documents';
import { Profile } from './pages/Profile';
import { Task, TaskCategory, TaskStatus, Document, UserProfile } from './types';

// Initial Mock Data
const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Sign Employee Contract',
    description: 'Review and e-sign your employment agreement in DocuSign.',
    status: TaskStatus.COMPLETED,
    category: TaskCategory.BEFORE_DAY_ONE,
    assignedTo: 'employee',
    dueDate: '2023-10-01'
  },
  {
    id: '2',
    title: 'Complete IT Equipment Form',
    description: 'Select your laptop preference (MacBook Pro vs Dell XPS).',
    status: TaskStatus.COMPLETED,
    category: TaskCategory.BEFORE_DAY_ONE,
    assignedTo: 'employee'
  },
  {
    id: '3',
    title: 'Setup Company Email',
    description: 'Log in to Google Workspace and set up 2FA.',
    status: TaskStatus.PENDING,
    category: TaskCategory.WEEK_ONE,
    assignedTo: 'employee',
    dueDate: '2023-10-15'
  },
  {
    id: '4',
    title: 'Team Introduction Meeting',
    description: '30-minute video call to meet the immediate team.',
    status: TaskStatus.PENDING,
    category: TaskCategory.WEEK_ONE,
    assignedTo: 'employee',
    dueDate: '2023-10-16'
  },
  {
    id: '5',
    title: 'Security Compliance Training',
    description: 'Watch the 45-minute video and pass the quiz.',
    status: TaskStatus.PENDING,
    category: TaskCategory.MONTH_ONE,
    assignedTo: 'employee'
  }
];

const INITIAL_DOCUMENTS: Document[] = [
  { id: '1', title: 'Offer Letter', type: 'PDF', status: 'SIGNED', signedDate: '2023-09-28' },
  { id: '2', title: 'Employee Handbook Acknowledgement', type: 'PDF', status: 'PENDING', dueDate: '2023-10-16' },
  { id: '3', title: 'Non-Disclosure Agreement (NDA)', type: 'PDF', status: 'PENDING', dueDate: '2023-10-16' },
  { id: '4', title: 'W-4 Tax Form', type: 'PDF', status: 'PENDING', dueDate: '2023-10-20' },
  { id: '5', title: 'Direct Deposit Form', type: 'PDF', status: 'PENDING', dueDate: '2023-10-20' },
];

const INITIAL_PROFILE: UserProfile = {
  name: 'Alex Chen',
  role: 'Product Designer',
  location: 'San Francisco, CA',
  bio: '',
  funFacts: [
    { question: 'Favorite snack', answer: '' },
    { question: 'Best travel destination', answer: '' },
    { question: 'Hidden talent', answer: '' }
  ]
};

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [documents, setDocuments] = useState<Document[]>(INITIAL_DOCUMENTS);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t =>
      t.id === id
        ? { ...t, status: t.status === TaskStatus.COMPLETED ? TaskStatus.PENDING : TaskStatus.COMPLETED }
        : t
    ));
  };

  const addTasks = (newTasks: Task[]) => {
    setTasks(prev => [...prev, ...newTasks]);
  };

  const handleSignDocument = (id: string) => {
    setDocuments(prev => prev.map(d => 
      d.id === id 
        ? { ...d, status: 'SIGNED', signedDate: new Date().toISOString().split('T')[0] } 
        : d
    ));
  };

  const handleUpdateProfile = (updated: UserProfile) => {
    setProfile(updated);
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard tasks={tasks} documents={documents} />} />
          <Route path="tasks" element={<Tasks tasks={tasks} toggleTask={toggleTask} />} />
          <Route path="documents" element={<Documents documents={documents} onSign={handleSignDocument} />} />
          <Route path="profile" element={<Profile profile={profile} onUpdate={handleUpdateProfile} />} />
          <Route path="team" element={<Team />} />
          <Route path="resources" element={<Resources />} />
          <Route path="admin" element={<Admin onAddTasks={addTasks} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;