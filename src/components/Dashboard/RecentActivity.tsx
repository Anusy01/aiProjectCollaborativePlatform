import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MessageSquare, CheckCircle, Lightbulb, Users } from 'lucide-react';
import { format } from 'date-fns';

const activities = [
  {
    id: '1',
    type: 'task_completed',
    icon: CheckCircle,
    color: 'text-green-500',
    bg: 'bg-green-50',
    title: 'Design AI Chat Interface',
    description: 'Task completed by Alex Chen',
    time: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: '2',
    type: 'idea_generated',
    icon: Lightbulb,
    color: 'text-yellow-500',
    bg: 'bg-yellow-50',
    title: 'AI Generated New Ideas',
    description: '3 new ideas added to brainstorming session',
    time: new Date(Date.now() - 1000 * 60 * 60),
  },
  {
    id: '3',
    type: 'team_joined',
    icon: Users,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    title: 'Sarah joined collaboration',
    description: 'Started working on Mobile App Redesign',
    time: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: '4',
    type: 'message',
    icon: MessageSquare,
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    title: 'New team discussion',
    description: 'Active conversation in #product-launch',
    time: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
];

export const RecentActivity: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        </div>
      </div>
      <div className="divide-y divide-gray-100">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          return (
            <motion.div
              key={activity.id}
              className="p-6 hover:bg-gray-50 transition-colors"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-10 h-10 rounded-full ${activity.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${activity.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {activity.title}
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">{activity.description}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    {format(activity.time, 'MMM d, h:mm a')}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};