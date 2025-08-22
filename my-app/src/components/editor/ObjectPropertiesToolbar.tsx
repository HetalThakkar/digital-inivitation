'use client';
import React from 'react';
import {
  FlipHorizontal, Copy, Trash2, X
} from 'lucide-react';

interface ObjectPropertiesToolbarProps {
  type: 'image' | 'sticker';
  onFlip: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onClose: () => void;
  onColorPickerToggle?: () => void;
  showColorPicker?: boolean;
}

const ObjectPropertiesToolbar: React.FC<ObjectPropertiesToolbarProps> = ({
  type,
  onFlip,
  onDuplicate,
  onDelete,
  onClose,
  onColorPickerToggle,
  showColorPicker = false
}) => {
  const renderButton = (
    icon: React.ReactNode,
    onClick: () => void,
    title: string,
    className?: string
  ) => (
    <button
      onClick={onClick}
      className={`p-2.5 rounded-lg hover:bg-gray-100 transition-colors ${className || ''}`}
      title={title}
    >
      {icon}
    </button>
  );

  return (
    <div className="hidden sm:block border-t bg-white px-6 py-3 animate-in slide-in-from-top duration-300 shadow-sm">
      <div className="flex items-center justify-center gap-3">
        {/* Color button - Only for stickers */}
        {type === 'sticker' && onColorPickerToggle && (
          <button
            onClick={onColorPickerToggle}
            className="p-2.5 rounded-lg hover:bg-gray-100 transition-colors"
            title="Sticker Tint"
          >
            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"></div>
          </button>
        )}

        {/* Flip Button */}
        {renderButton(
          <FlipHorizontal className="w-5 h-5 text-gray-600" />,
          onFlip,
          "Flip Horizontal"
        )}

        {/* Duplicate Button */}
        {renderButton(
          <Copy className="w-5 h-5 text-gray-600" />,
          onDuplicate,
          "Duplicate"
        )}

        {/* Delete Button */}
        {renderButton(
          <Trash2 className="w-5 h-5 text-gray-600" />,
          onDelete,
          "Delete"
        )}

        {/* Close button - Only for images */}
        {type === 'image' && (
          renderButton(
            <X className="w-5 h-5 text-gray-600" />,
            onClose,
            "Close"
          )
        )}
      </div>
    </div>
  );
};

export default ObjectPropertiesToolbar; 