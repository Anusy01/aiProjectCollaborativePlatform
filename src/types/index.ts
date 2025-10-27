export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'manager' | 'member' | 'viewer';
  isOnline: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  members: User[];
  createdAt: Date;
  updatedAt: Date;
  status: 'active' | 'completed' | 'on-hold';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignee?: User;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  projectId: string;
}

export interface IdeaNode {
  id: string;
  content: string;
  x: number;
  y: number;
  type: 'idea' | 'category' | 'action';
  color: string;
  connections: string[];
  aiGenerated?: boolean;
}

export interface ChatMessage {
  id: string;
  userId: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'file' | 'system';
  replyTo?: string;
}

export interface AnalyticsData {
  tasksCompleted: number;
  activeProjects: number;
  teamProductivity: number;
  aiSuggestions: number;
  collaborationScore: number;
}