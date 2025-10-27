import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, CheckCircle, Zap, Brain, Target } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export const DashboardStats: React.FC = () => {
  const { analyticsData } = useApp();

  const stats = [
    {
      title: 'Tasks Completed',
      value: analyticsData.tasksCompleted,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50',
      change: '+12%',
    },
    {
      title: 'Active Projects',
      value: analyticsData.activeProjects,
      icon: Target,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      change: '+3',
    },
    {
      title: 'Team Productivity',
      value: `${analyticsData.teamProductivity}%`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      change: '+8%',
    },
    {
      title: 'AI Suggestions',
      value: analyticsData.aiSuggestions,
      icon: Brain,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      change: '+24%',
    },
    {
      title: 'Collaboration Score',
      value: `${analyticsData.collaborationScore}%`,
      icon: Users,
      color: 'text-teal-600',
      bg: 'bg-teal-50',
      change: '+5%',
    },
    {
      title: 'Active Sessions',
      value: '12',
      icon: Zap,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      change: '+18%',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.title}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-500 font-medium">{stat.change}</span>
                  <span className="text-sm text-gray-500 ml-1">vs last week</span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};