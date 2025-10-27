import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from '../Layout/Sidebar';
import { Header } from '../Layout/Header';
import { DashboardStats } from './DashboardStats';
import { RecentActivity } from './RecentActivity';
import { IdeationHub } from '../AIIdeation/IdeationHub';
import { KanbanBoard } from '../Kanban/KanbanBoard';
import { TeamChat } from '../Chat/TeamChat';
import { CollaborativeWhiteboard } from '../Whiteboard/CollaborativeWhiteboard';
import { AnalyticsDashboard } from '../Analytics/AnalyticsDashboard';
import { useAuth } from '../../contexts/AuthContext';

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user } = useAuth();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user?.user_metadata?.first_name || 'User'}!
              </h1>
              <p className="text-gray-600 mt-2">Here's what's happening with your teams today.</p>
            </div>
            <DashboardStats />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RecentActivity />
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setActiveTab('ideation')}
                    className="w-full text-left p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
                  >
                    🧠 Start AI Brainstorming
                  </button>
                  <button
                    onClick={() => setActiveTab('kanban')}
                    className="w-full text-left p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    📋 View Project Boards
                  </button>
                  <button
                    onClick={() => setActiveTab('whiteboard')}
                    className="w-full text-left p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    🎨 Open Whiteboard
                  </button>
                  <button
                    onClick={() => setActiveTab('chat')}
                    className="w-full text-left p-3 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 transition-colors"
                  >
                    💬 Join Team Chat
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'ideation':
        return <IdeationHub />;
      case 'kanban':
        return <KanbanBoard />;
      case 'whiteboard':
        return <CollaborativeWhiteboard />;
      case 'chat':
        return <TeamChat />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'team':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Team Management</h1>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Management</h3>
              <p className="text-gray-600">Advanced user and role management features coming soon!</p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">⚙️</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Application Settings</h3>
              <p className="text-gray-600">Configuration options and preferences coming soon!</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="h-full"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};