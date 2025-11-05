import React, { useState, useEffect } from 'react';
import { GripVertical, Edit3, X } from 'lucide-react';

export interface PoetryCardData {
  id: string;
  content: string;
  type: 'word' | 'phrase' | 'line' | 'theme' | 'inspiration';
  x: number;
  y: number;
  color?: string;
}

interface PoetryCardProps {
  card: PoetryCardData;
  onUpdate: (id: string, updates: Partial<PoetryCardData>) => void;
  onDelete: (id: string) => void;
  isSelected?: boolean;
  onSelect?: (id: string) => void;
}

const cardColors = {
  word: 'bg-blue-100 border-blue-300 text-blue-900',
  phrase: 'bg-green-100 border-green-300 text-green-900', 
  line: 'bg-purple-100 border-purple-300 text-purple-900',
  theme: 'bg-orange-100 border-orange-300 text-orange-900',
  inspiration: 'bg-pink-100 border-pink-300 text-pink-900',
};

export function PoetryCard({ card, onUpdate, onDelete, isSelected, onSelect }: PoetryCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(card.content);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isEditing) return;
    
    setIsDragging(true);
    setDragStart({
      x: e.clientX - card.x,
      y: e.clientY - card.y,
    });
    onSelect?.(card.id);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    
    onUpdate(card.id, {
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Add global mouse events when dragging
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragStart]);

  const handleEdit = () => {
    if (isEditing) {
      onUpdate(card.id, { content: editContent });
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditContent(card.content);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`absolute select-none cursor-move transition-all duration-200 ${
        isSelected ? 'ring-2 ring-amber-500 ring-opacity-50' : ''
      } ${isDragging ? 'z-50 scale-105' : 'z-10'}`}
      style={{ 
        left: card.x, 
        top: card.y,
        transform: isDragging ? 'rotate(2deg)' : 'rotate(0deg)',
      }}
      onMouseDown={handleMouseDown}
    >
      <div className={`
        relative p-3 rounded-lg border-2 shadow-md hover:shadow-lg transition-all
        min-w-24 max-w-64 ${cardColors[card.type]}
        ${isDragging ? 'shadow-xl' : ''}
      `}>
        {/* Drag Handle */}
        <div className="absolute -left-2 top-1/2 -translate-y-1/2 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
          <GripVertical size={16} />
        </div>

        {/* Content */}
        {isEditing ? (
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleEdit}
            className="w-full bg-transparent border-none outline-none resize-none text-sm font-medium"
            rows={editContent.split('\n').length}
            autoFocus
          />
        ) : (
          <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">
            {card.content}
          </p>
        )}

        {/* Card Type Label */}
        <div className="text-xs opacity-60 mt-1 capitalize">
          {card.type}
        </div>

        {/* Action Buttons */}
        <div className="absolute -top-2 -right-2 flex gap-1 opacity-0 hover:opacity-100 transition-opacity">
          <button
            onClick={handleEdit}
            className="p-1 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
          >
            <Edit3 size={12} />
          </button>
          <button
            onClick={() => onDelete(card.id)}
            className="p-1 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors text-red-600"
          >
            <X size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}