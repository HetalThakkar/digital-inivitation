'use client';
import React, { useState } from 'react';
import { Type, Image, Sticker, Trash2, Copy, FlipHorizontal, Palette } from 'lucide-react';
import type { 
  TextMenuState, 
  TextProperties, 
  DropdownStates,
  StickerMenuState, 
  StickerItem, 
  StickerCategory 
} from '../types';
import * as fabric from 'fabric';

interface MobileBottomMenuProps {
  canvas: fabric.Canvas | null;
  textMenuState: TextMenuState;
  textProperties: TextProperties;
  dropdownStates: DropdownStates;
  stickerMenuState: StickerMenuState;
  setStickerMenuState: React.Dispatch<React.SetStateAction<StickerMenuState>>;
  selectedImage: fabric.FabricImage | null;
  selectedSticker: fabric.FabricImage | null;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  isUploadingImage: boolean;
  isLoadingSticker: boolean;
  mockStickers: StickerItem[];
  stickerCategories: StickerCategory[];
  onTextClick: () => void;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onStickerClick: (sticker: StickerItem) => void;
  onDeleteSelected: () => void;
  onDuplicateSelected: () => void;
  onFlipSelected: () => void;
  updateTextProperty: (property: keyof TextProperties, value: any) => void;
  toggleDropdown: (dropdownName: keyof DropdownStates) => void;
  handleTextDecoration: (decorationType: 'underline' | 'linethrough') => void;
  toggleTextCase: () => void;
}

export const MobileBottomMenu: React.FC<MobileBottomMenuProps> = ({
  canvas,
  textMenuState,
  textProperties,
  dropdownStates,
  stickerMenuState,
  setStickerMenuState,
  selectedImage,
  selectedSticker,
  fileInputRef,
  isUploadingImage,
  isLoadingSticker,
  mockStickers,
  stickerCategories,
  onTextClick,
  onImageUpload,
  onStickerClick,
  onDeleteSelected,
  onDuplicateSelected,
  onFlipSelected,
  updateTextProperty,
  toggleDropdown,
  handleTextDecoration,
  toggleTextCase
}) => {
  const [activePanel, setActivePanel] = useState<'menu' | 'text' | 'sticker' | 'image'>('menu');

  const backToMenu = () => {
    setActivePanel('menu');
    if (canvas) {
      canvas.discardActiveObject();
      canvas.renderAll();
    }
  };

  // Auto-detect when objects are selected
  React.useEffect(() => {
    if (textMenuState.isOpen && activePanel === 'menu') {
      setActivePanel('text');
    }
  }, [textMenuState.isOpen, activePanel]);

  React.useEffect(() => {
    if (selectedImage && activePanel === 'menu') {
      setActivePanel('image');
    }
  }, [selectedImage, activePanel]);

  React.useEffect(() => {
    if (selectedSticker && activePanel === 'menu') {
      setActivePanel('sticker');
    }
  }, [selectedSticker, activePanel]);

  const filteredStickers = mockStickers.filter(sticker => 
    sticker.category === stickerMenuState.selectedCategory
  );

  return (
    <>
      {/* Main Bottom Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
        {/* Main Menu */}
        {activePanel === 'menu' && (
          <div className="flex justify-around items-center py-3">
            <button
              onClick={() => {
                onTextClick();
                setActivePanel('text');
              }}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                textMenuState.isOpen ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
              }`}
            >
              <Type className="w-6 h-6" />
              <span className="text-xs mt-1">Text</span>
            </button>

            <button
              onClick={() => {
                setStickerMenuState(prev => ({ ...prev, isOpen: true }));
                setActivePanel('sticker');
              }}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                stickerMenuState.isOpen ? 'bg-purple-50 text-purple-600' : 'text-gray-600'
              }`}
            >
              <Sticker className="w-6 h-6" />
              <span className="text-xs mt-1">Sticker</span>
            </button>

            <button
              onClick={() => {
                fileInputRef.current?.click();
                setActivePanel('image');
              }}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                selectedImage ? 'bg-green-50 text-green-600' : 'text-gray-600'
              }`}
            >
              <Image className="w-6 h-6" />
              <span className="text-xs mt-1">Image</span>
            </button>

            <button className="flex flex-col items-center p-2 rounded-lg text-gray-600">
              <Palette className="w-6 h-6" />
              <span className="text-xs mt-1">Theme</span>
            </button>
          </div>
        )}

        {/* Text Panel */}
        {activePanel === 'text' && (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={backToMenu}
                className="px-3 py-1 text-sm text-blue-600 font-medium"
              >
                ← Back
              </button>
              <h3 className="font-semibold">Text Options</h3>
              <div className="w-16"></div>
            </div>

            <div className="space-y-3">
              {/* Font Size */}
              <div className="flex items-center justify-between">
                <span className="text-sm">Size</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateTextProperty('fontSize', Math.max(8, textProperties.fontSize - 2))}
                    className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full"
                  >
                    −
                  </button>
                  <span className="w-8 text-center">{textProperties.fontSize}</span>
                  <button
                    onClick={() => updateTextProperty('fontSize', Math.min(200, textProperties.fontSize + 2))}
                    className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Font Style */}
              <div className="flex gap-2">
                <button
                  onClick={() => updateTextProperty('fontWeight', textProperties.fontWeight === 'bold' ? 'normal' : 'bold')}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                    textProperties.fontWeight === 'bold'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  Bold
                </button>
                <button
                  onClick={() => updateTextProperty('fontStyle', textProperties.fontStyle === 'italic' ? 'normal' : 'italic')}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                    textProperties.fontStyle === 'italic'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  Italic
                </button>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={onDuplicateSelected}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-100 rounded-lg"
                >
                  <Copy className="w-4 h-4" />
                  <span className="text-sm">Duplicate</span>
                </button>
                <button
                  onClick={onDeleteSelected}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-100 text-red-600 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="text-sm">Delete</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sticker Panel */}
        {activePanel === 'sticker' && (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={backToMenu}
                className="px-3 py-1 text-sm text-purple-600 font-medium"
              >
                ← Back
              </button>
              <h3 className="font-semibold">Stickers</h3>
              <div className="w-16"></div>
            </div>

            {/* Categories */}
            <div className="mb-4">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {stickerCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setStickerMenuState(prev => ({ ...prev, selectedCategory: category.id }))}
                    className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                      stickerMenuState.selectedCategory === category.id
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    <span>{category.icon}</span>
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stickers Grid */}
            <div className="grid grid-cols-4 gap-3 max-h-40 overflow-y-auto">
              {filteredStickers.map((sticker) => (
                <button
                  key={sticker.id}
                  onClick={() => onStickerClick(sticker)}
                  disabled={isLoadingSticker}
                  className="aspect-square border border-gray-200 rounded-lg overflow-hidden hover:border-purple-500 transition-colors disabled:opacity-50"
                >
                  <img
                    src={sticker.url}
                    alt={sticker.name}
                    className="w-full h-full object-contain p-1"
                  />
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={onFlipSelected}
                className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-100 rounded-lg"
              >
                <FlipHorizontal className="w-4 h-4" />
                <span className="text-sm">Flip</span>
              </button>
              <button
                onClick={onDeleteSelected}
                className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-100 text-red-600 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
                <span className="text-sm">Delete</span>
              </button>
            </div>
          </div>
        )}

        {/* Image Panel */}
        {activePanel === 'image' && (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={backToMenu}
                className="px-3 py-1 text-sm text-green-600 font-medium"
              >
                ← Back
              </button>
              <h3 className="font-semibold">Image Options</h3>
              <div className="w-16"></div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-3 bg-green-500 text-white rounded-lg font-medium"
                disabled={isUploadingImage}
              >
                {isUploadingImage ? 'Uploading...' : 'Upload New Image'}
              </button>

              {selectedImage && (
                <div className="flex gap-2">
                  <button
                    onClick={onFlipSelected}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-100 rounded-lg"
                  >
                    <FlipHorizontal className="w-4 h-4" />
                    <span className="text-sm">Flip</span>
                  </button>
                  <button
                    onClick={onDeleteSelected}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-100 text-red-600 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="text-sm">Delete</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={onImageUpload}
        accept="image/*"
        className="hidden"
      />
    </>
  );
};