'use client';
import React from 'react';
import { Search, X } from 'lucide-react';

interface StickerItem {
  id: string;
  name: string;
  url: string;
  category: string;
  tags: string[];
  width?: number;
  height?: number;
}

interface StickerCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
}

interface StickerPanelProps {
  isOpen: boolean;
  searchQuery: string;
  selectedCategory: string;
  categories: StickerCategory[];
  stickers: StickerItem[];
  onSearchChange: (query: string) => void;
  onCategoryChange: (category: string) => void;
  onStickerSelect: (sticker: StickerItem) => void;
  isLoading?: boolean;
  onClose?: () => void;
}

const StickerPanel: React.FC<StickerPanelProps> = ({
  isOpen,
  searchQuery,
  selectedCategory,
  categories,
  stickers,
  onSearchChange,
  onCategoryChange,
  onStickerSelect,
  isLoading = false,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop to close sticker panel */}
      <div
        className="hidden sm:block fixed inset-0 z-40"
        onClick={onClose}
      />
      
      <div className="hidden sm:block fixed left-0 top-[66px] h-[calc(100vh-66px)] w-72 bg-white shadow-xl z-50">
        <div className="p-4">
          {/* Header with close button */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Stickers</h3>
            {onClose && (
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Close sticker panel"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            )}
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search stickers"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-300"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-300 mb-4"
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.icon} {category.name}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-3 gap-3">
            {stickers.map((sticker) => (
              <button
                key={sticker.id}
                onClick={() => onStickerSelect(sticker)}
                disabled={isLoading}
                className="group relative w-full aspect-square bg-white rounded-lg p-2 hover:bg-gray-50 transition-all disabled:opacity-50"
                title={sticker.name}
              >
                <div className="w-full h-full p-2">
                  <img
                    src={sticker.url}
                    alt={sticker.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
              <div className="flex items-center space-x-2 text-green-600">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-green-600 border-t-transparent"></div>
                <span className="text-sm">Adding sticker...</span>
              </div>
            </div>
          )}

          {/* Empty State */}
          {stickers.length === 0 && !isLoading && (
            <div className="text-center py-8">
              <p className="text-gray-500">No stickers found</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default StickerPanel; 