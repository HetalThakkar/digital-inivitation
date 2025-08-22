'use client';
import React, { useState } from 'react';
import { 
  ChevronDown, 
  AlignCenter, 
  AlignLeft, 
  AlignRight, 
  X 
} from 'lucide-react';
import type { TextProperties, DropdownStates } from '../types';

interface TextPanelProps {
  isOpen: boolean;
  textProperties: TextProperties;
  dropdownStates: DropdownStates;
  updateTextProperty: (property: keyof TextProperties, value: any) => void;
  toggleDropdown: (dropdownName: keyof DropdownStates) => void;
  closeAllDropdowns: () => void;
  handleTextDecoration: (decorationType: 'underline' | 'linethrough') => void;
  toggleTextCase: () => void;
  onClose: () => void;
}

export const TextPanel: React.FC<TextPanelProps> = ({
  isOpen,
  textProperties,
  dropdownStates,
  updateTextProperty,
  toggleDropdown,
  closeAllDropdowns,
  handleTextDecoration,
  toggleTextCase,
  onClose
}) => {
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false);

  // Available fonts - easily extensible
  const availableFonts = [
    'Arial', 'Georgia', 'Times New Roman', 'Helvetica', 'Verdana',
    'Comic Sans MS', 'Impact', 'Trebuchet MS', 'Courier New', 'Palatino'
  ];

  // Color palettes
  const designColors = ['#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
  const defaultColors = [
    '#000000', '#434343', '#666666', '#999999', '#B7B7B7', '#CCCCCC', '#D9D9D9', '#EFEFEF',
    '#F3F3F3', '#FFFFFF', '#980000', '#FF0000', '#FF9900', '#FFFF00', '#00FF00', '#00FFFF',
    '#4A86E8', '#0000FF', '#9900FF', '#FF00FF', '#E6B8AF', '#F4CCCC', '#FCE5CD', '#FFF2CC',
    '#D9EAD3', '#D0E0E3', '#C9DAF8', '#CFE2F3', '#D9D2E9', '#EAD1DC'
  ];
  const foilColors = ['#FFD700', '#C0C0C0', '#CD7F32', '#E5E4E2'];
  const glitterColors = ['#FFD700', '#C0C0C0', '#FF1493', '#00BFFF'];

  const handleTextAlignment = (alignment: 'left' | 'center' | 'right' | 'justify') => {
    updateTextProperty('textAlign', alignment);
    closeAllDropdowns();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Desktop Text Panel */}
      <div className="hidden sm:block bg-white border-t border-gray-200 animate-in slide-in-from-top duration-300">
        <div className="flex items-center justify-center py-2 px-4">
          <div className="flex items-center gap-3">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              title="Close Text Panel"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Font Family Dropdown */}
            <div className="relative">
              <select
                value={textProperties.fontFamily}
                onChange={(e) => updateTextProperty('fontFamily', e.target.value)}
                className="appearance-none pl-4 pr-10 py-1.5 bg-white border border-teal-400 rounded-full text-sm font-medium min-w-[140px] focus:outline-none focus:border-teal-500 hover:border-teal-500 transition-colors cursor-pointer"
              >
                {availableFonts.map(font => (
                  <option key={font} value={font}>{font}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" />
            </div>

            {/* Font Size Controls */}
            <div className="flex items-center">
              <button
                onClick={() => updateTextProperty('fontSize', Math.max(8, textProperties.fontSize - 2))}
                className="w-8 h-8 flex items-center justify-center text-gray-600 border border-gray-300 rounded-l-full hover:bg-gray-50 transition-colors"
                title="Decrease font size"
              >
                <span className="text-lg">−</span>
              </button>

              <div className="px-3 h-8 flex items-center border-t border-b border-gray-300 min-w-[40px] text-center bg-white">
                <span className="text-sm text-gray-700 w-full">{textProperties.fontSize}</span>
              </div>

              <button
                onClick={() => updateTextProperty('fontSize', Math.min(200, textProperties.fontSize + 2))}
                className="w-8 h-8 flex items-center justify-center text-gray-600 border border-gray-300 rounded-r-full hover:bg-gray-50 transition-colors"
                title="Increase font size"
              >
                <span className="text-lg">+</span>
              </button>
            </div>

            {/* Bold Button */}
            <button
              onClick={() => updateTextProperty('fontWeight', textProperties.fontWeight === 'bold' ? 'normal' : 'bold')}
              className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
                textProperties.fontWeight === 'bold'
                  ? 'bg-teal-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              title="Bold"
            >
              <span className="text-base font-bold">B</span>
            </button>

            {/* Italic Button */}
            <button
              onClick={() => updateTextProperty('fontStyle', textProperties.fontStyle === 'italic' ? 'normal' : 'italic')}
              className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
                textProperties.fontStyle === 'italic'
                  ? 'bg-teal-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              title="Italic"
            >
              <span className="italic text-base font-serif">I</span>
            </button>

            {/* Color Picker */}
            <div className="relative">
              {/* Color Button */}
              <button
                onClick={() => setIsColorPickerOpen(!isColorPickerOpen)}
                className="w-8 h-8 rounded-full border-2 border-gray-400 cursor-pointer hover:border-gray-500 transition-colors shadow-sm relative"
                style={{ backgroundColor: textProperties.fill }}
                title="Text Color"
              >
                {textProperties.fill === '#ffffff' && (
                  <div className="absolute inset-0 rounded-full border border-gray-200" />
                )}
              </button>

              {/* Color Dropdown */}
              {isColorPickerOpen && (
                <>
                  {/* Backdrop */}
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsColorPickerOpen(false)}
                  />

                  {/* Dropdown Panel */}
                  <div className="absolute top-full left-0 mt-2 w-[320px] bg-white border border-gray-200 rounded-lg shadow-xl z-50 p-3">
                    {/* Design Colors Section */}
                    <div className="mb-3">
                      <div className="text-xs text-gray-600 font-medium mb-2">Design colors</div>
                      <div className="flex gap-1.5">
                        {designColors.map((color, index) => (
                          <button
                            key={`design-${index}`}
                            onClick={() => {
                              updateTextProperty('fill', color);
                              setIsColorPickerOpen(false);
                            }}
                            className={`w-8 h-8 rounded-full hover:scale-110 transition-transform ${
                              textProperties.fill === color ? 'ring-2 ring-offset-2 ring-teal-500' : ''
                            }`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Default Colors Section */}
                    <div className="mb-3">
                      <div className="text-xs text-gray-600 font-medium mb-2">Default colors</div>
                      <div className="grid grid-cols-8 gap-1.5">
                        {defaultColors.map((color, index) => (
                          <button
                            key={`default-${index}`}
                            onClick={() => {
                              updateTextProperty('fill', color);
                              setIsColorPickerOpen(false);
                            }}
                            className={`w-8 h-8 rounded-full hover:scale-110 transition-transform ${
                              color === '#ffffff' ? 'border-2 border-gray-300' : ''
                            } ${textProperties.fill === color ? 'ring-2 ring-offset-2 ring-teal-500' : ''}`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Foil Section */}
                    <div className="mb-3">
                      <div className="text-xs text-gray-600 font-medium mb-2">Foil</div>
                      <div className="flex gap-1.5">
                        {foilColors.map((color, index) => (
                          <button
                            key={`foil-${index}`}
                            onClick={() => {
                              updateTextProperty('fill', color);
                              setIsColorPickerOpen(false);
                            }}
                            className={`w-8 h-8 rounded-full hover:scale-110 transition-transform ${
                              textProperties.fill === color ? 'ring-2 ring-offset-2 ring-teal-500' : ''
                            }`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Glitters Section */}
                    <div>
                      <div className="text-xs text-gray-600 font-medium mb-2">Glitters</div>
                      <div className="flex gap-1.5">
                        {glitterColors.map((color, index) => (
                          <button
                            key={`glitter-${index}`}
                            onClick={() => {
                              updateTextProperty('fill', color);
                              setIsColorPickerOpen(false);
                            }}
                            className={`w-8 h-8 rounded-full hover:scale-110 transition-transform relative overflow-hidden ${
                              textProperties.fill === color ? 'ring-2 ring-offset-2 ring-teal-500' : ''
                            }`}
                            style={{ backgroundColor: color }}
                          >
                            {/* Glitter effect overlay */}
                            <div className="absolute inset-0 opacity-50"
                              style={{
                                backgroundImage: `radial-gradient(circle at 30% 30%, white 1px, transparent 1px),
                                radial-gradient(circle at 70% 70%, white 1px, transparent 1px)`,
                                backgroundSize: '10px 10px'
                              }}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Text Alignment Dropdown */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('alignment')}
                className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
                  dropdownStates.alignment
                    ? 'bg-teal-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                title="Text Alignment"
              >
                {textProperties.textAlign === 'center' ? (
                  <AlignCenter className="w-4 h-4" />
                ) : textProperties.textAlign === 'right' ? (
                  <AlignRight className="w-4 h-4" />
                ) : (
                  <AlignLeft className="w-4 h-4" />
                )}
              </button>

              {/* Alignment Dropdown Menu */}
              {dropdownStates.alignment && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 p-2">
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleTextAlignment('left')}
                      className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
                        textProperties.textAlign === 'left'
                          ? 'bg-teal-500 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <AlignLeft className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleTextAlignment('center')}
                      className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
                        textProperties.textAlign === 'center'
                          ? 'bg-teal-500 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <AlignCenter className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleTextAlignment('right')}
                      className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
                        textProperties.textAlign === 'right'
                          ? 'bg-teal-500 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <AlignRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Text Effects Button */}
            <button
              onClick={() => toggleDropdown('textEffects')}
              className={`px-3 py-1 text-xs font-medium rounded-full border transition-colors ${
                dropdownStates.textEffects
                  ? 'bg-teal-500 text-white border-teal-500'
                  : 'text-gray-600 border-gray-300 hover:bg-gray-100'
              }`}
            >
              Effects
            </button>

            {/* Text Effects Dropdown */}
            {dropdownStates.textEffects && (
              <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 p-2">
                <div className="space-y-1">
                  <button
                    onClick={() => handleTextDecoration('underline')}
                    className={`w-full px-3 py-2 text-left rounded-lg transition-colors ${
                      textProperties.underline
                        ? 'bg-teal-500 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="underline">Underline</span>
                  </button>
                  <button
                    onClick={() => handleTextDecoration('linethrough')}
                    className={`w-full px-3 py-2 text-left rounded-lg transition-colors ${
                      textProperties.linethrough
                        ? 'bg-teal-500 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="line-through">Strikethrough</span>
                  </button>
                  <button
                    onClick={toggleTextCase}
                    className="w-full px-3 py-2 text-left rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Toggle Case
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};