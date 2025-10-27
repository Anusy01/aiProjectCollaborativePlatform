import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Pen, 
  Square, 
  Circle, 
  Type, 
  Eraser, 
  Undo, 
  Redo, 
  Download, 
  Users,
  Palette,
  MousePointer
} from 'lucide-react';

interface DrawingPoint {
  x: number;
  y: number;
}

interface DrawingPath {
  id: string;
  points: DrawingPoint[];
  color: string;
  width: number;
  tool: 'pen' | 'eraser';
}

const colors = [
  '#000000', '#FF0000', '#00FF00', '#0000FF',
  '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500'
];

const cursors = [
  { id: '1', x: 150, y: 200, color: '#3B82F6', user: 'Sarah' },
  { id: '2', x: 300, y: 150, color: '#8B5CF6', user: 'Mike' },
];

export const CollaborativeWhiteboard: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [activeTool, setActiveTool] = useState<'pen' | 'eraser' | 'select'>('pen');
  const [activeColor, setActiveColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(3);
  const [paths, setPaths] = useState<DrawingPath[]>([]);
  const [currentPath, setCurrentPath] = useState<DrawingPoint[]>([]);

  const tools = [
    { id: 'select', icon: MousePointer, label: 'Select' },
    { id: 'pen', icon: Pen, label: 'Pen' },
    { id: 'eraser', icon: Eraser, label: 'Eraser' },
    { id: 'rectangle', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'text', icon: Type, label: 'Text' },
  ];

  const startDrawing = (e: React.MouseEvent) => {
    if (activeTool === 'pen' || activeTool === 'eraser') {
      setIsDrawing(true);
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        const point = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
        setCurrentPath([point]);
      }
    }
  };

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing || (activeTool !== 'pen' && activeTool !== 'eraser')) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      const point = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      setCurrentPath(prev => [...prev, point]);
    }
  };

  const stopDrawing = () => {
    if (isDrawing && currentPath.length > 0) {
      const newPath: DrawingPath = {
        id: Date.now().toString(),
        points: currentPath,
        color: activeTool === 'eraser' ? '#FFFFFF' : activeColor,
        width: brushSize,
        tool: activeTool,
      };
      setPaths(prev => [...prev, newPath]);
      setCurrentPath([]);
    }
    setIsDrawing(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw all paths
    paths.forEach(path => {
      if (path.points.length < 2) return;

      ctx.beginPath();
      ctx.strokeStyle = path.color;
      ctx.lineWidth = path.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.moveTo(path.points[0].x, path.points[0].y);
      path.points.forEach(point => {
        ctx.lineTo(point.x, point.y);
      });
      ctx.stroke();
    });

    // Draw current path
    if (currentPath.length > 1) {
      ctx.beginPath();
      ctx.strokeStyle = activeTool === 'eraser' ? '#FFFFFF' : activeColor;
      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.moveTo(currentPath[0].x, currentPath[0].y);
      currentPath.forEach(point => {
        ctx.lineTo(point.x, point.y);
      });
      ctx.stroke();
    }
  }, [paths, currentPath, activeColor, brushSize, activeTool]);

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Tools */}
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              {tools.map(tool => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    onClick={() => setActiveTool(tool.id as any)}
                    className={`p-2 rounded-md transition-colors ${
                      activeTool === tool.id
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    title={tool.label}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                );
              })}
            </div>

            {/* Colors */}
            <div className="flex items-center space-x-2">
              <Palette className="w-5 h-5 text-gray-400" />
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                {colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setActiveColor(color)}
                    className={`w-8 h-8 rounded-md border-2 transition-all ${
                      activeColor === color ? 'border-gray-400 scale-110' : 'border-gray-200'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Brush Size */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Size:</span>
              <input
                type="range"
                min="1"
                max="20"
                value={brushSize}
                onChange={(e) => setBrushSize(parseInt(e.target.value))}
                className="w-20"
              />
              <span className="text-sm text-gray-600 w-8">{brushSize}px</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors">
              <Undo className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors">
              <Redo className="w-5 h-5" />
            </button>
            
            <div className="flex items-center space-x-2 px-3 py-2 bg-green-50 text-green-700 rounded-lg">
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">3 collaborators</span>
            </div>
            
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative overflow-hidden">
        <canvas
          ref={canvasRef}
          width={1200}
          height={800}
          className="absolute inset-0 cursor-crosshair"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />

        {/* Collaborative Cursors */}
        {cursors.map(cursor => (
          <motion.div
            key={cursor.id}
            className="absolute pointer-events-none z-10"
            style={{
              left: cursor.x,
              top: cursor.y,
              color: cursor.color,
            }}
            animate={{
              x: Math.sin(Date.now() / 1000) * 20,
              y: Math.cos(Date.now() / 1000) * 20,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <MousePointer className="w-5 h-5" fill="currentColor" />
            <span
              className="ml-2 px-2 py-1 text-xs text-white rounded-md font-medium"
              style={{ backgroundColor: cursor.color }}
            >
              {cursor.user}
            </span>
          </motion.div>
        ))}

        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}
        />
      </div>
    </div>
  );
};