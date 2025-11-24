export enum TaskStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  OVERDUE = 'OVERDUE'
}

export enum TaskCategory {
  BEFORE_DAY_ONE = 'Before Day 1',
  WEEK_ONE = 'Week 1',
  MONTH_ONE = 'Month 1',
  ADMIN = 'Admin'
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  category: TaskCategory;
  dueDate?: string;
  assignedTo: 'employee' | 'admin';
}

export interface User {
  id: string;
  name: string;
  role: string;
  department: string;
  startDate: string;
  email: string;
  avatarUrl: string;
  bio?: string;
  location?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  intro: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export interface Document {
  id: string;
  title: string;
  type: 'PDF' | 'DOC';
  status: 'PENDING' | 'SIGNED';
  dueDate?: string;
  signedDate?: string;
}

export interface UserProfile {
  name: string;
  role: string;
  location: string;
  bio: string;
  funFacts: {
    question: string;
    answer: string;
  }[];
}