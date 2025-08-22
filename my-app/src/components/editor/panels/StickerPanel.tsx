'use client';
import React from 'react';
import { X, Search } from 'lucide-react';
import type { StickerMenuState, StickerItem, StickerCategory } from '../types';

interface StickerPanelProps {
  isOpen: boolean;
  stickerMenuState: StickerMenuState;
  setStickerMenuState: React.Dispatch<React.SetStateAction<StickerMenuState>>;
  mockStickers: StickerItem[];
  stickerCategories: StickerCategory[];
  onStickerClick: (sticker: StickerItem) => void;
  isLoadingSticker: boolean;
  onClose: () => void;
}

export const StickerPanel: React.FC<StickerPanelProps> = ({
  isOpen,
  stickerMenuState,
  setStickerMenuState,
  mockStickers,
  stickerCategories,
  onStickerClick,
  isLoadingSticker,
  onClose
}) => {
  const filteredStickers = mockStickers.filter(sticker => {
    const matchesCategory = sticker.category === stickerMenuState.selectedCategory;
    const matchesSearch = stickerMenuState.searchQuery === '' || 
      sticker.name.toLowerCase().includes(stickerMenuState.searchQuery.toLowerCase()) ||
      sticker.tags.some(tag => tag.toLowerCase().includes(stickerMenuState.searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  if (!isOpen) return null;

  return (
    <div className="hidden sm:block fixed right-0 top-0 bottom-0 w-80 bg-white border-l border-gray-200 shadow-lg z-40">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">Stickers</h3>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search stickers..."
            value={stickerMenuState.searchQuery}
            onChange={(e) => setStickerMenuState(prev => ({ ...prev, searchQuery: e.target.value }))}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="p-4 border-b border-gray-200">
        <div className="grid grid-cols-2 gap-2">
          {stickerCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setStickerMenuState(prev => ({ ...prev, selectedCategory: category.id }))}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                stickerMenuState.selectedCategory === category.id
                  ? 'bg-teal-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="text-base">{category.icon}</span>
              <span>{category.name}</span>
              <span className="text-xs opacity-75">({category.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stickers Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {isLoadingSticker && (
          <div className="flex items-center justify-center py-8">
            <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        
        <div className="grid grid-cols-3 gap-3">
          {filteredStickers.map((sticker) => (
            <button
              key={sticker.id}
              onClick={() => onStickerClick(sticker)}
              disabled={isLoadingSticker}
              className="group aspect-square border border-gray-200 rounded-lg overflow-hidden hover:border-teal-500 hover:shadow-md transition-all duration-200 disabled:opacity-50"
              title={sticker.name}
            >
              <img
                src={sticker.url}
                alt={sticker.name}
                className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-200"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/100x100?text=Error';
                }}
              />
            </button>
          ))}
        </div>

        {filteredStickers.length === 0 && !isLoadingSticker && (
          <div className="flex flex-col items-center justify-center py-8 text-gray-500">
            <div className="text-4xl mb-2">🔍</div>
            <p className="text-center">No stickers found</p>
            <p className="text-sm text-center mt-1">Try a different category or search term</p>
          </div>
        )}
      </div>
    </div>
  );
};