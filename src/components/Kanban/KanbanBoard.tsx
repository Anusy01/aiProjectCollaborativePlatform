import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { motion } from 'framer-motion';
import { Plus, MoreHorizontal, Clock, User, Tag } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Task } from '../../types';

const columns = [
  { id: 'todo', title: 'To Do', color: 'bg-gray-100' },
  { id: 'in-progress', title: 'In Progress', color: 'bg-blue-100' },
  { id: 'review', title: 'Review', color: 'bg-yellow-100' },
  { id: 'done', title: 'Done', color: 'bg-green-100' },
];

const priorityColors = {
  low: 'border-l-gray-400',
  medium: 'border-l-yellow-400',
  high: 'border-l-orange-400',
  urgent: 'border-l-red-400',
};

export const KanbanBoard: React.FC = () => {
  const { tasks, updateTask, selectedProject } = useApp();
  const [draggedTask, setDraggedTask] = useState<string | null>(null);

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    setDraggedTask(null);

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    updateTask(draggableId, {
      status: destination.droppableId as Task['status'],
      updatedAt: new Date(),
    });
  };

  const TaskCard: React.FC<{ task: Task; index: number }> = ({ task, index }) => (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <motion.div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white rounded-lg shadow-sm border-l-4 p-4 mb-3 hover:shadow-md transition-shadow ${
            priorityColors[task.priority]
          } ${snapshot.isDragging ? 'rotate-3 shadow-lg' : ''}`}
          layout
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-medium text-gray-900 text-sm flex-1">
              {task.title}
            </h4>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          
          <p className="text-gray-600 text-xs mb-3 line-clamp-2">
            {task.description}
          </p>
          
          <div className="flex flex-wrap gap-1 mb-3">
            {task.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs flex items-center"
              >
                <Tag className="w-2 h-2 mr-1" />
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {task.assignee && (
                <div className="flex items-center space-x-1">
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                    <User className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-xs text-gray-500">{task.assignee.name}</span>
                </div>
              )}
            </div>
            
            {task.dueDate && (
              <div className="flex items-center space-x-1 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>{new Date(task.dueDate).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </Draggable>
  );

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {selectedProject?.name || 'Project Board'}
            </h1>
            <p className="text-gray-600">
              {selectedProject?.description || 'Manage your project tasks'}
            </p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-x-auto">
        <DragDropContext 
          onDragEnd={handleDragEnd}
          onDragStart={(start) => setDraggedTask(start.draggableId)}
        >
          <div className="flex space-x-6 min-w-max">
            {columns.map((column) => {
              const columnTasks = tasks.filter(task => task.status === column.id);
              
              return (
                <div key={column.id} className="w-80 flex-shrink-0">
                  <div className={`${column.color} rounded-lg p-4 mb-4`}>
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-800">{column.title}</h3>
                      <span className="bg-white text-gray-600 px-2 py-1 rounded-full text-sm">
                        {columnTasks.length}
                      </span>
                    </div>
                  </div>
                  
                  <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`min-h-96 rounded-lg p-2 transition-colors ${
                          snapshot.isDraggingOver ? 'bg-blue-50 ring-2 ring-blue-200' : 'bg-transparent'
                        }`}
                      >
                        {columnTasks.map((task, index) => (
                          <TaskCard key={task.id} task={task} index={index} />
                        ))}
                        {provided.placeholder}
                        
                        {columnTasks.length === 0 && !snapshot.isDraggingOver && (
                          <div className="text-center text-gray-400 py-8">
                            <p className="text-sm">Drop tasks here</p>
                          </div>
                        )}
                      </div>
                    )}
                  </Droppable>
                </div>
              );
            })}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
};