'use client';
import React from 'react';
import {
  ChevronDown, AlignCenter, AlignLeft, AlignRight
} from 'lucide-react';

interface TextProperties {
  fontFamily: string;
  fontSize: number;
  fontWeight: string | number;
  fontStyle: string;
  fill: string;
  textAlign: string;
}

interface TextToolbarProps {
  textProperties: TextProperties;
  onFontFamilyChange: (fontFamily: string) => void;
  onFontSizeChange: (delta: number) => void;
  onFontWeightToggle: () => void;
  onFontStyleToggle: () => void;
  onColorChange: (color: string) => void;
  onAlignmentChange: (align: 'left' | 'center' | 'right') => void;
  onColorPickerToggle: () => void;
}

const TextToolbar: React.FC<TextToolbarProps> = ({
  textProperties,
  onFontFamilyChange,
  onFontSizeChange,
  onFontWeightToggle,
  onFontStyleToggle,
  onColorChange,
  onAlignmentChange,
  onColorPickerToggle
}) => {
  const fontFamilies = [
    { value: 'Arial', label: 'Arial' },
    { value: 'Times New Roman', label: 'Times New Roman' },
    { value: 'Helvetica', label: 'Helvetica' },
    { value: 'Georgia', label: 'Georgia' },
    { value: 'Verdana', label: 'Verdana' }
  ];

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

  return (
    <div className="hidden sm:block bg-white border-t border-gray-200 animate-in slide-in-from-top duration-300">
      <div className="flex items-center justify-center py-2 px-4">
        <div className="flex items-center gap-3">
          {/* Font Family Dropdown */}
          <div className="relative">
            <select
              value={textProperties.fontFamily}
              onChange={(e) => onFontFamilyChange(e.target.value)}
              className="appearance-none pl-4 pr-10 py-1.5 bg-white border border-teal-400 rounded-full text-sm font-medium min-w-[140px] focus:outline-none focus:border-teal-500 hover:border-teal-500 transition-colors cursor-pointer"
            >
              {fontFamilies.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" />
          </div>

          {/* Font Size Controls */}
          <div className="flex items-center">
            <button
              onClick={() => onFontSizeChange(-2)}
              className="w-8 h-8 flex items-center justify-center text-gray-600 border border-gray-300 rounded-l-full hover:bg-gray-50 transition-colors"
              title="Decrease font size"
            >
              <span className="text-lg">−</span>
            </button>
            <div className="px-3 h-8 flex items-center border-t border-b border-gray-300 min-w-[40px] text-center bg-white">
              <span className="text-sm text-gray-700 w-full">{textProperties.fontSize}</span>
            </div>
            <button
              onClick={() => onFontSizeChange(2)}
              className="w-8 h-8 flex items-center justify-center text-gray-600 border border-gray-300 rounded-r-full hover:bg-gray-50 transition-colors"
              title="Increase font size"
            >
              <span className="text-lg">+</span>
            </button>
          </div>

          {/* Bold Button */}
          {renderButton(
            onFontWeightToggle,
            textProperties.fontWeight === 'bold',
            <span className="text-base text-md">B</span>,
            "Bold"
          )}

          {/* Italic Button */}
          {renderButton(
            onFontStyleToggle,
            textProperties.fontStyle === 'italic',
            <span className="italic text-base font-serif">I</span>,
            "Italic"
          )}

          {/* Color Picker */}
          <div className="relative">
            <button
              onClick={onColorPickerToggle}
              className="w-8 h-8 rounded-full border-2 border-gray-400 cursor-pointer hover:border-gray-500 transition-colors shadow-sm relative"
              style={{ backgroundColor: textProperties.fill }}
              title="Text Color"
            >
              {textProperties.fill === '#ffffff' && (
                <div className="absolute inset-0 rounded-full border border-gray-200" />
              )}
            </button>
          </div>

          {/* Text Alignment */}
          <div className="flex items-center gap-1">
            {renderButton(
              () => onAlignmentChange('left'),
              textProperties.textAlign === 'left',
              <AlignLeft className="w-4 h-4" />,
              "Align Left"
            )}
            {renderButton(
              () => onAlignmentChange('center'),
              textProperties.textAlign === 'center',
              <AlignCenter className="w-4 h-4" />,
              "Align Center"
            )}
            {renderButton(
              () => onAlignmentChange('right'),
              textProperties.textAlign === 'right',
              <AlignRight className="w-4 h-4" />,
              "Align Right"
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextToolbar; 