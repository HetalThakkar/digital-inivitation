'use client';
import React from 'react';
import {
  Download, FileText, Image, ChevronDown, Type, Sticker, Palette, ChevronLeft,
  Undo2, Redo2, Save, ChevronRight
} from 'lucide-react';

interface EditorHeaderProps {
  variant: 'desktop' | 'mobile';
  onTextClick: () => void;
  onStickerClick: () => void;
  onImageClick: () => void;
  onThemeClick: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onSave: () => void;
  onExport: () => void;
  onBack?: () => void;
  canUndo: boolean;
  canRedo: boolean;
  isTextMenuOpen: boolean;
  isStickerMenuOpen: boolean;
  hasSelectedImage: boolean;
  isExporting: boolean;
  isExportDropdownOpen: boolean;
  onExportDropdownToggle: () => void;
  onExportPDF: () => void;
  onExportImage: () => void;
}

const EditorHeader: React.FC<EditorHeaderProps> = ({
  variant,
  onTextClick,
  onStickerClick,
  onImageClick,
  onThemeClick,
  onUndo,
  onRedo,
  onSave,
  onExport,
  onBack,
  canUndo,
  canRedo,
  isTextMenuOpen,
  isStickerMenuOpen,
  hasSelectedImage,
  isExporting,
  isExportDropdownOpen,
  onExportDropdownToggle,
  onExportPDF,
  onExportImage
}) => {
  const isDesktop = variant === 'desktop';

  const renderLogo = () => (
    <div className="flex items-center gap-2 mr-4">
      <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-lg">G</span>
      </div>
      <span className="text-xl font-semibold text-gray-800">Greetings</span>
    </div>
  );

  const renderToolButton = (
    icon: React.ReactNode,
    label: string,
    onClick: () => void,
    isActive: boolean = false,
    variant: 'default' | 'success' | 'warning' = 'default'
  ) => {
    const baseClasses = "flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all";
    const activeClasses = {
      default: isActive ? 'text-teal-600' : 'text-gray-700 hover:bg-gray-50',
      success: isActive ? 'bg-cyan-50 text-cyan-700' : 'text-gray-700 hover:bg-gray-50',
      warning: isActive ? 'bg-green-50 text-green-600' : 'text-gray-700 hover:bg-gray-50'
    };

    return (
      <button
        onClick={onClick}
        className={`${baseClasses} ${activeClasses[variant]}`}
      >
        {icon}
        <span className="text-md font-medium">{label}</span>
      </button>
    );
  };

  const renderActionButton = (
    icon: React.ReactNode,
    onClick: () => void,
    disabled: boolean = false,
    title?: string,
    className?: string
  ) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`p-2 rounded-lg transition-all ${disabled
        ? 'text-gray-300 cursor-not-allowed'
        : 'text-gray-600 hover:bg-gray-100'
        } ${className || ''}`}
      title={title}
    >
      {icon}
    </button>
  );

  const renderExportButton = () => (
    <div className="relative">
      <button
        onClick={onExportDropdownToggle}
        disabled={isExporting}
        className={`flex items-center gap-2 px-5 py-2 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition-all duration-200 shadow-sm hover:shadow-md ${isExporting ? 'opacity-75 cursor-not-allowed' : ''}`}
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
            <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isExportDropdownOpen ? 'rotate-90' : ''}`} />
          </>
        )}
      </button>

      {isExportDropdownOpen && !isExporting && (
        <div className={`absolute right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50 ${isDesktop ? 'w-64' : 'w-48'}`}>
          <button
            onClick={onExportPDF}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left group"
          >
            <div className="p-2 bg-red-50 rounded-lg group-hover:bg-red-100 transition-colors">
              <FileText className="w-5 h-5 text-red-600" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-900">Download PDF</div>
              <div className="text-xs text-gray-500">High-quality PDF document</div>
            </div>
          </button>

          <div className="border-t border-gray-200"></div>

          <button
            onClick={onExportImage}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left group"
          >
            <div className="p-2 bg-green-50 rounded-lg group-hover:bg-green-100 transition-colors">
              <Image className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-900">Download Image</div>
              <div className="text-xs text-gray-500">PNG image format</div>
            </div>
          </button>
        </div>
      )}
    </div>
  );

  if (isDesktop) {
    return (
      <div className="bg-white shadow-sm hidden sm:block">
        <div className="flex items-center justify-between px-8 py-3">
          <div className="flex items-center gap-3">
            {renderLogo()}
            <div className="h-8 w-px bg-gray-200"></div>

            {renderToolButton(
              <Type className="w-5 h-5" strokeWidth={2} />,
              "Text",
              onTextClick,
              isTextMenuOpen
            )}

            {renderToolButton(
              <Sticker className="w-6 h-6" strokeWidth={2} />,
              "Sticker",
              onStickerClick,
              isStickerMenuOpen,
              'warning'
            )}

            {renderToolButton(
              <Image className="w-6 h-6" strokeWidth={2} />,
              "Image",
              onImageClick,
              hasSelectedImage,
              'success'
            )}

            {renderToolButton(
              <Palette className="w-6 h-6" strokeWidth={2} />,
              "Theme color",
              onThemeClick
            )}
          </div>

          <div className="flex items-center gap-2">
            {renderActionButton(
              <Undo2 className="w-6 h-6" strokeWidth={2} />,
              onUndo,
              !canUndo,
              "Undo (Ctrl+Z)"
            )}

            {renderActionButton(
              <Redo2 className="w-6 h-6" strokeWidth={2} />,
              onRedo,
              !canRedo,
              "Redo (Ctrl+Y)"
            )}

            <div className="h-8 w-px bg-gray-200 mx-2"></div>

            <button 
              onClick={onSave}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
            >
              <Save className="w-6 h-6" strokeWidth={2} />
              <span className="text-md font-medium">Save draft</span>
            </button>
          </div>

          {renderExportButton()}
        </div>
      </div>
    );
  }

  // Mobile header
  return (
    <div className="sm:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-200 shadow-sm z-50">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-1">
          {onBack && renderActionButton(
            <ChevronLeft className="w-6 h-6 text-gray-700" strokeWidth={2} />,
            onBack,
            false,
            "Go back"
          )}

          {renderActionButton(
            <Undo2 className="w-6 h-6" strokeWidth={2} />,
            onUndo,
            !canUndo,
            "Undo"
          )}

          {renderActionButton(
            <Redo2 className="w-6 h-6" strokeWidth={2} />,
            onRedo,
            !canRedo,
            "Redo"
          )}
        </div>

        <div className="flex items-center gap-2">
          <button className="px-2.5 py-1.5 text-xs text-teal-700 rounded-full transition-colors font-medium">
            Wedding
          </button>

          {renderExportButton()}
        </div>
      </div>
    </div>
  );
};

export default EditorHeader; 