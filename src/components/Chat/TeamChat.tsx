import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Paperclip, Smile, Search, Hash, Users, Phone, Video } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { ChatMessage } from '../../types';

const channels = [
  { id: 'general', name: 'general', members: 12, unread: 0 },
  { id: 'product-launch', name: 'product-launch', members: 8, unread: 3 },
  { id: 'design-team', name: 'design-team', members: 5, unread: 1 },
  { id: 'random', name: 'random', members: 15, unread: 0 },
];

const mockMessages: ChatMessage[] = [
  {
    id: '1',
    userId: '1',
    content: 'Great progress on the AI features! The ideation module is working beautifully.',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    type: 'text',
  },
  {
    id: '2',
    userId: '2',
    content: 'Thanks! Should we schedule a demo for the stakeholders?',
    timestamp: new Date(Date.now() - 1000 * 60 * 25),
    type: 'text',
  },
  {
    id: '3',
    userId: '1',
    content: 'Absolutely. I\'ll send out calendar invites for tomorrow afternoon.',
    timestamp: new Date(Date.now() - 1000 * 60 * 20),
    type: 'text',
  },
];

export const TeamChat: React.FC = () => {
  const { currentUser, addChatMessage } = useApp();
  const [activeChannel, setActiveChannel] = useState('product-launch');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim() || !currentUser) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: currentUser.id,
      content: message,
      timestamp: new Date(),
      type: 'text',
    };

    setMessages(prev => [...prev, newMessage]);
    addChatMessage(newMessage);
    setMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-80 bg-gray-900 text-white flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Team Chat</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
                <Search className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
                <Phone className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
                <Video className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-3">
              Channels
            </h3>
            <div className="space-y-1">
              {channels.map((channel) => (
                <motion.button
                  key={channel.id}
                  onClick={() => setActiveChannel(channel.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
                    activeChannel === channel.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center space-x-2">
                    <Hash className="w-4 h-4" />
                    <span className="font-medium">{channel.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {channel.unread > 0 && (
                      <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                        {channel.unread}
                      </span>
                    )}
                    <div className="flex items-center space-x-1 text-xs text-gray-400">
                      <Users className="w-3 h-3" />
                      <span>{channel.members}</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* User Status */}
        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold">AC</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-900"></div>
            </div>
            <div>
              <div className="font-medium">{currentUser?.name}</div>
              <div className="text-sm text-gray-400">Online</div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Hash className="w-5 h-5 text-gray-400" />
              <h3 className="text-lg font-semibold text-gray-900">
                {channels.find(c => c.id === activeChannel)?.name}
              </h3>
              <span className="text-sm text-gray-500">
                {channels.find(c => c.id === activeChannel)?.members} members
              </span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <AnimatePresence>
            {messages.map((msg, index) => {
              const isOwn = msg.userId === currentUser?.id;
              const showAvatar = index === 0 || messages[index - 1].userId !== msg.userId;

              return (
                <motion.div
                  key={msg.id}
                  className={`flex items-start space-x-3 ${isOwn ? 'flex-row-reverse space-x-reverse' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  {showAvatar && (
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-semibold text-gray-600">
                        {isOwn ? 'AC' : 'TM'}
                      </span>
                    </div>
                  )}
                  {!showAvatar && <div className="w-8" />}
                  
                  <div className={`flex flex-col max-w-xs lg:max-w-md ${isOwn ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`px-4 py-2 rounded-lg ${
                        isOwn
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                    </div>
                    <span className="text-xs text-gray-400 mt-1">
                      {msg.timestamp.toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={`Message #${channels.find(c => c.id === activeChannel)?.name}`}
                className="w-full px-4 py-3 pr-20 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={1}
                style={{ minHeight: '44px', maxHeight: '120px' }}
              />
              <div className="absolute right-2 top-2 flex items-center space-x-1">
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors">
                  <Paperclip className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors">
                  <Smile className="w-4 h-4" />
                </button>
              </div>
            </div>
            <motion.button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};