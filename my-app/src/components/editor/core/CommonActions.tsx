'use client';
import React from 'react';
import { Copy, Trash2, FlipHorizontal } from 'lucide-react';

interface CommonObjectActionsProps {
  onDuplicate: () => void;
  onDelete: () => void;
  className?: string;
}

export const CommonObjectActions: React.FC<CommonObjectActionsProps> = ({
  onDuplicate,
  onDelete,
  className = ""
}) => (
  <div className={`flex items-center space-x-2 pl-4 ${className}`}>
    <button
      onClick={onDuplicate}
      className="px-3 py-2 items-center space-x-1"
      title="Duplicate (Ctrl+D)"
    >
      <Copy className="w-5 h-5" />
    </button>

    <button
      onClick={onDelete}
      className="px-3 py-2 flex items-center space-x-1"
      title="Delete (Del)"
    >
      <Trash2 className="w-5 h-5" />
    </button>
  </div>
);

interface FlipButtonProps {
  isFlipped: boolean;
  onFlip: () => void;
  theme?: 'purple' | 'green';
}

export const FlipButton: React.FC<FlipButtonProps> = ({
  isFlipped,
  onFlip,
  theme = 'purple'
}) => {
  const themeColors = {
    purple: {
      active: 'bg-purple-600 text-white border-purple-600 hover:bg-purple-700',
      inactive: 'bg-white border-purple-300 text-purple-700 hover:bg-purple-100'
    },
    green: {
      active: 'bg-green-600 text-white border-green-600 hover:bg-green-700',
      inactive: 'bg-white border-green-300 text-green-700 hover:bg-green-100'
    }
  };

  return (
    <button
      onClick={onFlip}
      className={`px-3 py-2 flex items-center space-x-2 ${isFlipped
        ? themeColors[theme].active
        : themeColors[theme].inactive
        }`}
      title="Flip Horizontally"
    >
      <FlipHorizontal className="w-5 h-5" strokeWidth={1.5} />
    </button>
  );
};