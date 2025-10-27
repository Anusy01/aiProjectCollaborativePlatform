import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { User, Project, Task, IdeaNode, ChatMessage, AnalyticsData } from '../types';

interface AppContextType {
  currentUser: User | null;
  projects: Project[];
  selectedProject: Project | null;
  tasks: Task[];
  ideaNodes: IdeaNode[];
  chatMessages: ChatMessage[];
  analyticsData: AnalyticsData;
  setCurrentUser: (user: User | null) => void;
  setSelectedProject: (project: Project | null) => void;
  addTask: (task: Task) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  addIdeaNode: (node: IdeaNode) => void;
  updateIdeaNode: (nodeId: string, updates: Partial<IdeaNode>) => void;
  addChatMessage: (message: ChatMessage) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);


const mockProjects: Project[] = [
  {
    id: '1',
    name: 'AI Product Launch',
    description: 'Revolutionary AI-powered collaboration platform launch',
    color: '#2563eb',
    members: [],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date(),
    status: 'active',
  },
  {
    id: '2',
    name: 'Mobile App Redesign',
    description: 'Complete UX/UI overhaul for mobile experience',
    color: '#7c3aed',
    members: [],
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date(),
    status: 'active',
  },
];

const mockTasks: Task[] = [];

const mockAnalytics: AnalyticsData = {
  tasksCompleted: 47,
  activeProjects: 3,
  teamProductivity: 87,
  aiSuggestions: 156,
  collaborationScore: 92,
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  
  // Convert Supabase user to our User type
  const currentUser: User | null = user ? {
    id: user.id,
    name: user.user_metadata?.full_name || user.email || 'User',
    email: user.email || '',
    avatar: user.user_metadata?.avatar_url || '',
    role: 'manager', // This would come from your profiles table
    isOnline: true,
  } : null;

  const [projects] = useState<Project[]>(mockProjects);
  const [selectedProject, setSelectedProject] = useState<Project | null>(mockProjects[0]);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [ideaNodes, setIdeaNodes] = useState<IdeaNode[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [analyticsData] = useState<AnalyticsData>(mockAnalytics);

  const addTask = (task: Task) => {
    setTasks(prev => [...prev, task]);
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const addIdeaNode = (node: IdeaNode) => {
    setIdeaNodes(prev => [...prev, node]);
  };

  const updateIdeaNode = (nodeId: string, updates: Partial<IdeaNode>) => {
    setIdeaNodes(prev => prev.map(node => 
      node.id === nodeId ? { ...node, ...updates } : node
    ));
  };

  const addChatMessage = (message: ChatMessage) => {
    setChatMessages(prev => [...prev, message]);
  };

  const value: AppContextType = {
    currentUser: currentUser,
    projects,
    selectedProject,
    tasks,
    ideaNodes,
    chatMessages,
    analyticsData,
    setCurrentUser: () => {}, // No-op since user is managed by AuthContext
    setSelectedProject,
    addTask,
    updateTask,
    addIdeaNode,
    updateIdeaNode,
    addChatMessage,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};