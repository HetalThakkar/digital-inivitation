'use client';
import React, { useRef } from 'react';
import { 
  Type, 
  Image, 
  Sticker, 
  Palette, 
  Undo2, 
  Redo2, 
  Save, 
  Download,
  ChevronRight,
  FileText
} from 'lucide-react';
import { exportHelpers } from '../utils/fabricHelpers';
import type { TextMenuState, StickerMenuState } from '../types';
import * as fabric from 'fabric';

interface DesktopToolbarProps {
  textMenuState: TextMenuState;
  stickerMenuState: StickerMenuState;
  selectedImage: fabric.FabricImage | null;
  onTextClick: () => void;
  onStickerClick: () => void;
  onImageClick: () => void;
  onUndo: () => Promise<boolean>;
  onRedo: () => Promise<boolean>;
  canUndo: boolean;
  canRedo: boolean;
  isExportDropdownOpen: boolean;
  setIsExportDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isExporting: boolean;
  canvas: fabric.Canvas | null;
  onBackNavigation: () => void;
}

export const DesktopToolbar: React.FC<DesktopToolbarProps> = ({
  textMenuState,
  stickerMenuState,
  selectedImage,
  onTextClick,
  onStickerClick,
  onImageClick,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  isExportDropdownOpen,
  setIsExportDropdownOpen,
  isExporting,
  canvas,
  onBackNavigation
}) => {
  const exportDropdownRef = useRef<HTMLDivElement>(null);

  const handleExportPDF = async () => {
    if (!canvas) return;
    
    setIsExportDropdownOpen(false);
    const success = await exportHelpers.exportAsPDF(canvas, 'my-design.pdf');
    if (success) {
      console.log('PDF exported successfully');
    }
  };

  const handleExportImage = async () => {
    if (!canvas) return;
    
    setIsExportDropdownOpen(false);
    const success = exportHelpers.exportAsImage(canvas, 'my-design.png', 'png');
    if (success) {
      console.log('Image exported successfully');
    }
  };

  const mockTemplates = [
    {
      name: 'Template 1',
      backgroundImg: 'https://images.greetingsisland.com/images/invitations/wedding/sprig%20sprays.jpg?auto=compress',
      json: {
        version: "6.7.1",
        objects: [
          {
            type: "textbox",
            left: 240,
            top: 200,
            width: 300,
            text: "Sample Text",
            fontSize: 48,
            fill: "#7f8c8d",
            fontFamily: "Georgia",
            fontWeight: "bold",
            originX: "center",
            originY: "center",
            textAlign: "center",
          }
        ],
        background: "white"
      }
    }
  ];

  const loadTemplate = async (templateName: string) => {
    if (!canvas) return;
    
    const template = mockTemplates.find(t => t.name === templateName);
    if (template) {
      try {
        await canvas.loadFromJSON(template.json);
        canvas.requestRenderAll();
        console.log(`Template "${templateName}" loaded successfully`);
      } catch (error) {
        console.error('Error loading template:', error);
      }
    }
  };

  return (
    <div className="bg-white shadow-sm hidden sm:block">
      {/* Main Header */}
      <div className="flex items-center justify-between px-8 py-3">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2 mr-4">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className="text-xl font-semibold text-gray-800">Greetings</span>
          </div>
          <div className="h-8 w-px bg-gray-200"></div>

          {/* Text Button */}
          <button
            onClick={onTextClick}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all ${
              textMenuState.isOpen
                ? 'text-teal-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Type className="w-5 h-5" strokeWidth={2} />
            <span className="text-md font-medium">Text</span>
          </button>

          {/* Sticker Button */}
          <button
            onClick={onStickerClick}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all ${
              stickerMenuState.isOpen
                ? 'text-teal-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Sticker className="w-6 h-6" strokeWidth={2} />
            <span className="text-md font-medium">Sticker</span>
          </button>

          {/* Image Button */}
          <button
            onClick={onImageClick}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all ${
              selectedImage
                ? 'bg-cyan-50 text-cyan-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Image className="w-6 h-6" strokeWidth={2} />
            <span className="text-md font-medium">Image</span>
          </button>

          {/* Theme Color Button */}
          <button className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-gray-700 hover:bg-gray-50 transition-all">
            <Palette className="w-6 h-6" strokeWidth={2} />
            <span className="text-md font-medium">Theme color</span>
          </button>

          {/* Template Buttons */}
          <div className="flex flex-wrap gap-2 justify-center">
            {mockTemplates.map((template) => (
              <button
                key={template.name}
                className="px-4 py-2 text-teal-600 rounded transition-colors hover:bg-teal-50"
                onClick={() => loadTemplate(template.name)}
              >
                {template.name}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          {/* Undo/Redo */}
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className={`p-2 rounded-lg transition-all ${
              canUndo
                ? 'text-gray-600 hover:bg-gray-100'
                : 'text-gray-300 cursor-not-allowed'
            }`}
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="w-6 h-6" strokeWidth={2} />
          </button>

          <button
            onClick={onRedo}
            disabled={!canRedo}
            className={`p-2 rounded-lg transition-all ${
              canRedo
                ? 'text-gray-600 hover:bg-gray-100'
                : 'text-gray-300 cursor-not-allowed'
            }`}
            title="Redo (Ctrl+Y)"
          >
            <Redo2 className="w-6 h-6" strokeWidth={2} />
          </button>

          {/* Divider */}
          <div className="h-8 w-px bg-gray-200 mx-2"></div>

          {/* Save Draft Button */}
          <button
            onClick={() => console.log('Save draft')}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
          >
            <Save className="w-6 h-6" strokeWidth={2} />
            <span className="text-md font-medium">Save draft</span>
          </button>

          {/* Export Dropdown */}
          <div className="relative" ref={exportDropdownRef}>
            <button
              onClick={() => setIsExportDropdownOpen(!isExportDropdownOpen)}
              disabled={isExporting}
              className={`
                flex items-center gap-2 px-5 py-2
                bg-teal-500 text-white rounded-full
                hover:bg-teal-600 transition-all duration-200
                shadow-sm hover:shadow-md
                ${isExporting ? 'opacity-75 cursor-not-allowed' : ''}
              `}
              aria-label="Export options"
              aria-expanded={isExportDropdownOpen}
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span className="font-medium">Exporting...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span className="font-medium">Export</span>
                  <ChevronRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isExportDropdownOpen ? 'rotate-90' : ''
                    }`}
                  />
                </>
              )}
            </button>

            {/* Export Dropdown Menu */}
            {isExportDropdownOpen && !isExporting && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="py-2">
                  <button
                    onClick={handleExportPDF}
                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span className="font-medium">Export as PDF</span>
                  </button>
                  <button
                    onClick={handleExportImage}
                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Image className="w-4 h-4" />
                    <span className="font-medium">Export as Image</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};