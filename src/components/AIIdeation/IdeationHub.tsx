import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, Plus, Download, Share2 } from 'lucide-react';
import { IdeaGenerator } from './IdeaGenerator';
import { IdeaBoard } from './IdeaBoard';

export const IdeationHub: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'generate' | 'board'>('generate');

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI Ideation Hub</h1>
              <p className="text-gray-600">Generate and organize brilliant ideas with AI assistance</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Share Session</span>
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-4 mt-6">
          <button
            onClick={() => setActiveMode('generate')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              activeMode === 'generate'
                ? 'bg-purple-100 text-purple-700 border-2 border-purple-200'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Generator</span>
          </button>
          <button
            onClick={() => setActiveMode('board')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              activeMode === 'board'
                ? 'bg-purple-100 text-purple-700 border-2 border-purple-200'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Idea Board</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        {activeMode === 'generate' ? <IdeaGenerator /> : <IdeaBoard />}
      </div>
    </div>
  );
};