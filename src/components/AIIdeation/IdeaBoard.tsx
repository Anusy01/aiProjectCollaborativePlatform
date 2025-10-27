import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Link, Trash2, Edit3, Zap } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { IdeaNode } from '../../types';

export const IdeaBoard: React.FC = () => {
  const { ideaNodes, addIdeaNode, updateIdeaNode } = useApp();
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const colors = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4'];

  const createNode = (x: number, y: number) => {
    const newNode: IdeaNode = {
      id: Date.now().toString(),
      content: 'New Idea',
      x,
      y,
      type: 'idea',
      color: colors[Math.floor(Math.random() * colors.length)],
      connections: [],
    };
    addIdeaNode(newNode);
    setSelectedNode(newNode.id);
    setIsCreating(false);
  };

  const generateAIIdea = () => {
    const aiIdeas = [
      'Automated project risk assessment',
      'Smart resource allocation',
      'Predictive task completion',
      'Team performance optimization',
      'Intelligent meeting scheduling',
    ];
    
    const randomIdea = aiIdeas[Math.floor(Math.random() * aiIdeas.length)];
    
    const aiNode: IdeaNode = {
      id: Date.now().toString(),
      content: randomIdea,
      x: Math.random() * 300 + 100,
      y: Math.random() * 200 + 100,
      type: 'idea',
      color: '#8B5CF6',
      connections: [],
      aiGenerated: true,
    };
    
    addIdeaNode(aiNode);
  };

  return (
    <div className="h-full relative bg-gray-50">
      {/* Toolbar */}
      <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
        <button
          onClick={() => setIsCreating(!isCreating)}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
            isCreating ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
          } shadow-sm border border-gray-200`}
        >
          <Plus className="w-4 h-4" />
          <span>Add Idea</span>
        </button>
        
        <button
          onClick={generateAIIdea}
          className="flex items-center space-x-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-sm"
        >
          <Zap className="w-4 h-4" />
          <span>AI Suggest</span>
        </button>
      </div>

      {/* Canvas */}
      <div
        className="w-full h-full relative overflow-hidden cursor-crosshair"
        onClick={(e) => {
          if (isCreating) {
            const rect = e.currentTarget.getBoundingClientRect();
            createNode(e.clientX - rect.left, e.clientY - rect.top);
          }
        }}
      >
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}
        />

        {/* Idea Nodes */}
        {ideaNodes.map((node) => (
          <motion.div
            key={node.id}
            className="absolute cursor-move"
            style={{ left: node.x, top: node.y }}
            drag
            dragMomentum={false}
            onDragEnd={(_, info) => {
              updateIdeaNode(node.id, {
                x: node.x + info.offset.x,
                y: node.y + info.offset.y,
              });
            }}
            whileHover={{ scale: 1.05 }}
            whileDrag={{ scale: 1.1 }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <div
              className="relative min-w-32 max-w-64 p-4 rounded-lg shadow-lg border-2 border-white text-white font-medium text-sm"
              style={{ backgroundColor: node.color }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedNode(node.id === selectedNode ? null : node.id);
              }}
            >
              {node.aiGenerated && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                  <Zap className="w-3 h-3 text-white" />
                </div>
              )}
              
              <div className="break-words">{node.content}</div>
              
              {selectedNode === node.id && (
                <motion.div
                  className="absolute -bottom-12 left-0 flex items-center space-x-1 bg-white rounded-lg shadow-lg border border-gray-200 p-2"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <button className="p-1 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded">
                    <Edit3 className="w-3 h-3" />
                  </button>
                  <button className="p-1 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded">
                    <Link className="w-3 h-3" />
                  </button>
                  <button className="p-1 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}

        {/* Instructions */}
        {ideaNodes.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <Plus className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">Start Your Brainstorm</h3>
              <p>Click "Add Idea" or "AI Suggest" to begin creating your idea map</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};