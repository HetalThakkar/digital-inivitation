'use client';
import React, { useState } from 'react';
import { Type, Sticker, Image, Palette, X, Copy, Trash2, FlipHorizontal } from 'lucide-react';

interface TextProperties {
  fontFamily: string;
  fontSize: number;
  fontWeight: string | number;
  fontStyle: string;
  fill: string;
  textAlign: string;
}

interface MobileToolbarProps {
  onTextClick: () => void;
  onStickerClick: () => void;
  onImageClick: () => void;
  onThemeClick: () => void;
  isTextMenuOpen: boolean;
  isStickerMenuOpen: boolean;
  hasSelectedImage: boolean;
  activePanel: 'menu' | 'text' | 'sticker' | 'image' | 'theme';
  onBackToMenu: () => void;
  textProperties: TextProperties;
  onFontSizeChange: (delta: number) => void;
  onTextColorChange: (color: string) => void;
  onTextAlignment: (align: 'left' | 'center' | 'right') => void;
  onFlipObject: () => void;
  onDuplicateObject: () => void;
  onDeleteObject: () => void;
  canvas: any;
}

const MobileToolbar: React.FC<MobileToolbarProps> = ({
  onTextClick,
  onStickerClick,
  onImageClick,
  onThemeClick,
  isTextMenuOpen,
  isStickerMenuOpen,
  hasSelectedImage,
  activePanel,
  onBackToMenu,
  textProperties,
  onFontSizeChange,
  onTextColorChange,
  onTextAlignment,
  onFlipObject,
  onDuplicateObject,
  onDeleteObject,
  canvas
}) => {
  const [showColorPicker, setShowColorPicker] = useState(false);

  const renderToolButton = (
    icon: React.ReactNode,
    label: string,
    onClick: () => void,
    isActive: boolean = false,
    activeColor: string = 'blue'
  ) => {
    const activeClasses = {
      blue: isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600',
      green: isActive ? 'bg-green-50 text-green-600' : 'text-gray-600',
      purple: isActive ? 'bg-purple-50 text-purple-600' : 'text-gray-600'
    };

    return (
      <button
        onClick={onClick}
        className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeClasses[activeColor as keyof typeof activeClasses]}`}
      >
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </button>
    );
  };

  const renderButton = (
    onClick: () => void,
    isActive: boolean,
    children: React.ReactNode,
    title?: string
  ) => (
    <button
      onClick={onClick}
      className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
        isActive
          ? 'bg-teal-500 text-white'
          : 'text-gray-600 hover:bg-gray-100'
      }`}
      title={title}
    >
      {children}
    </button>
  );

  // Main Menu
  if (activePanel === 'menu') {
    return (
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
        <div className="flex justify-around items-center py-2">
          {renderToolButton(
            <Type className="w-6 h-6 mb-1" />,
            "Text",
            onTextClick,
            isTextMenuOpen,
            'blue'
          )}

          {renderToolButton(
            <Sticker className="w-6 h-6 mb-1" />,
            "Sticker",
            onStickerClick,
            isStickerMenuOpen,
            'green'
          )}

          {renderToolButton(
            <Image className="w-6 h-6 mb-1" />,
            "Image",
            onImageClick,
            hasSelectedImage,
            'purple'
          )}

          {renderToolButton(
            <Palette className="w-6 h-6 mb-1" />,
            "Theme",
            onThemeClick,
            false
          )}
        </div>
      </div>
    );
  }

  // Text Properties Panel
  if (activePanel === 'text') {
    return (
      <>
        <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
          <div className="p-2">
            <div className="flex items-center justify-between gap-2">
              <button onClick={onBackToMenu} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-6 h-6" />
              </button>

              <button onClick={onDeleteObject} className="p-2 hover:bg-gray-100 rounded-lg">
                <Trash2 className="w-6 h-6" />
              </button>

              <button onClick={onDuplicateObject} className="p-2 hover:bg-gray-100 rounded-lg">
                <Copy className="w-6 h-6" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onFontSizeChange(-2)}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 border border-gray-300 rounded-l hover:bg-gray-50"
                >
                  <span className="text-sm">−</span>
                </button>
                <div className="px-2 h-8 flex items-center border-t border-b border-gray-300 min-w-[30px] text-center bg-white">
                  <span className="text-xs text-gray-700">{textProperties.fontSize}</span>
                </div>
                <button
                  onClick={() => onFontSizeChange(2)}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 border border-gray-300 rounded-r hover:bg-gray-50"
                >
                  <span className="text-sm">+</span>
                </button>
              </div>

              <button
                onClick={() => setShowColorPicker(true)}
                className="w-8 h-8 rounded-full border-2 border-gray-400"
                style={{ backgroundColor: textProperties.fill }}
              />

              <div className="flex items-center gap-1">
                {renderButton(
                  () => onTextAlignment('left'),
                  textProperties.textAlign === 'left',
                  <span className="text-xs">L</span>
                )}
                {renderButton(
                  () => onTextAlignment('center'),
                  textProperties.textAlign === 'center',
                  <span className="text-xs">C</span>
                )}
                {renderButton(
                  () => onTextAlignment('right'),
                  textProperties.textAlign === 'right',
                  <span className="text-xs">R</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Color Picker Popup */}
        {showColorPicker && (
          <>
            {/* Backdrop to close color picker */}
            <div
              className="sm:hidden fixed inset-0 z-40"
              onClick={() => setShowColorPicker(false)}
            />
            <div className="sm:hidden fixed bottom-16 left-0 right-0 z-50 p-4">
              <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-3">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-medium">Choose Color</span>
                  <button onClick={() => setShowColorPicker(false)} className="p-1 hover:bg-gray-100 rounded">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {['#000000', '#ffffff', '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#6b7280'].map(color => (
                    <button
                      key={color}
                      onClick={() => {
                        onTextColorChange(color);
                        setShowColorPicker(false);
                      }}
                      className={`w-10 h-10 rounded-lg border-2 ${textProperties.fill === color ? 'border-blue-500' : 'border-gray-300'}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </>
    );
  }

  // Image Properties Panel
  if (activePanel === 'image') {
    return (
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
        <div className="p-2">
          <div className="flex items-center justify-between gap-2">
            <button onClick={onBackToMenu} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-6 h-6" />
            </button>

            <button onClick={onDeleteObject} className="p-2 hover:bg-gray-100 rounded-lg">
              <Trash2 className="w-6 h-6" />
            </button>

            <button onClick={onFlipObject} className="px-3 py-1 rounded-lg hover:bg-gray-50">
              <FlipHorizontal className="w-6 h-6" strokeWidth={1.5} />
            </button>

            <button onClick={onDuplicateObject} className="px-3 py-1 rounded-lg hover:bg-gray-50">
              <Copy className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Sticker Properties Panel
  if (activePanel === 'sticker') {
    return (
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
        <div className="p-2">
          <div className="flex items-center justify-between gap-2">
            <button onClick={onBackToMenu} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-6 h-6" />
            </button>

            <button onClick={onDeleteObject} className="p-2 hover:bg-gray-100 rounded-lg">
              <Trash2 className="w-6 h-6" />
            </button>

            <button onClick={onFlipObject} className="px-3 py-1 rounded-lg hover:bg-gray-50">
              <FlipHorizontal className="w-6 h-6" strokeWidth={1.5} />
            </button>

            <button onClick={onDuplicateObject} className="px-3 py-1 rounded-lg hover:bg-gray-50">
              <Copy className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Theme Panel
  if (activePanel === 'theme') {
    return (
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
        <div className="p-2">
          <div className="flex items-center gap-2">
            <button onClick={onBackToMenu} className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0">
              <X className="w-5 h-5" />
            </button>

            <div className="w-px h-8 bg-gray-100 flex-shrink-0" />

            <span className="text-sm font-medium flex-shrink-0">Theme color</span>

            <div className="w-px h-8 bg-gray-100 flex-shrink-0" />

            <div className="flex gap-2 flex-1 overflow-x-auto">
              {['#ffffff', '#000000', '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'].map(color => (
                <button
                  key={color}
                  onClick={() => {
                    if (canvas) {
                      canvas.backgroundColor = color;
                      canvas.renderAll();
                    }
                  }}
                  className={`w-8 h-8 rounded-full border-2 flex-shrink-0 ${canvas?.backgroundColor === color ? 'border-blue-500' : 'border-gray-300'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default MobileToolbar; 