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
  word: 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-300 text-blue-900',
  phrase: 'bg-gradient-to-br from-green-50 to-green-100 border-green-300 text-green-900',
  line: 'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-300 text-purple-900',
  theme: 'bg-gradient-to-br from-orange-50 to-orange-100 border-orange-300 text-orange-900',
  inspiration: 'bg-gradient-to-br from-pink-50 to-pink-100 border-pink-300 text-pink-900',
};

const cardAccents = {
  word: 'hover:border-blue-400 focus-within:ring-blue-400',
  phrase: 'hover:border-green-400 focus-within:ring-green-400',
  line: 'hover:border-purple-400 focus-within:ring-purple-400',
  theme: 'hover:border-orange-400 focus-within:ring-orange-400',
  inspiration: 'hover:border-pink-400 focus-within:ring-pink-400',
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
      className={`absolute select-none cursor-move transition-all duration-300 ease-out group ${
        isSelected ? 'ring-2 ring-primary-400 ring-opacity-60' : ''
      } ${isDragging ? 'z-50 scale-110' : 'z-10'}`}
      style={{
        left: card.x,
        top: card.y,
        transform: isDragging ? 'rotate(2deg)' : 'rotate(0deg)',
      }}
      onMouseDown={handleMouseDown}
    >
      <div className={`
        relative p-4 rounded-xl border-2 shadow-card hover:shadow-card-hover
        transition-all duration-300
        min-w-32 max-w-72
        ${cardColors[card.type]}
        ${cardAccents[card.type]}
        ${isDragging ? 'shadow-strong scale-105' : ''}
        backdrop-blur-sm
      `}>
        {/* Drag Handle */}
        <div className="absolute -left-3 top-1/2 -translate-y-1/2 text-gray-500 opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-grab active:cursor-grabbing">
          <div className="bg-white rounded-full p-1 shadow-soft">
            <GripVertical size={14} />
          </div>
        </div>

        {/* Content */}
        {isEditing ? (
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleEdit}
            className="w-full bg-transparent border-none outline-none resize-none text-sm font-medium leading-relaxed focus:ring-0"
            rows={Math.max(editContent.split('\n').length, 1)}
            autoFocus
          />
        ) : (
          <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">
            {card.content}
          </p>
        )}

        {/* Card Type Badge */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-current opacity-20">
          <span className="text-2xs font-mono uppercase tracking-wider opacity-75">
            {card.type}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="absolute -top-2.5 -right-2.5 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 scale-90 group-hover:scale-100">
          <button
            onClick={handleEdit}
            className="p-1.5 bg-white rounded-full shadow-medium hover:shadow-strong hover:bg-gray-50 transition-all duration-200 hover:scale-110 active:scale-95"
            title="Edit"
          >
            <Edit3 size={13} className="text-gray-600" />
          </button>
          <button
            onClick={() => onDelete(card.id)}
            className="p-1.5 bg-white rounded-full shadow-medium hover:shadow-strong hover:bg-red-50 transition-all duration-200 text-red-500 hover:text-red-600 hover:scale-110 active:scale-95"
            title="Delete"
          >
            <X size={13} />
          </button>
        </div>

        {/* Decorative corner accent */}
        <div className="absolute bottom-0 right-0 w-6 h-6 opacity-10">
          <div className="absolute bottom-1 right-1 w-1 h-3 bg-current rounded-full"></div>
          <div className="absolute bottom-1 right-1 w-3 h-1 bg-current rounded-full"></div>
        </div>
      </div>
    </div>
  );
}