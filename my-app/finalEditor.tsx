'use client';
import * as fabric from 'fabric';
import {
  Download, FileText, Image, ChevronDown, Type, Sticker, Palette, ChevronLeft,
  Undo2, Redo2, Trash2, X, Search, FlipHorizontal, Copy,
  ChevronRight,
  Save,
  AlignCenter, AlignLeft, AlignRight,
  AlignVerticalSpaceAround
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SketchPicker } from 'react-color';
import type { Canvas, FabricObject } from 'fabric';


interface TextMenuState {
  isOpen: boolean;
  selectedTextObject: fabric.Textbox | fabric.IText | null;
  triggeredBy: 'button' | 'selection' | 'none';
}

interface TextProperties {
  fontFamily: string;
  fontSize: number;
  fontWeight: number | string;
  fontStyle: string;
  textAlign: string;
  fill: string;
  underline: boolean;
  linethrough: boolean;
  textDecoration: string;
  lineHeight: number;
  charSpacing: number; //Letter spacing property
  path: string | null; // SVG path for curved text
  pathSide: 'left' | 'right'; // Which side of path
  pathStartOffset: number; // Offset along path
}

interface DropdownStates {
  alignment: boolean;
  textEffects: boolean;
  lineHeight: boolean;
  letterSpacing: boolean; //Letter spacing dropdown
  curvedText: boolean; // Curved text dropdown
}

interface StickerMenuState {
  isOpen: boolean;
  selectedCategory: string;
  searchQuery: string;
}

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

interface ColorPickerProps {
  isOpen: boolean;
  currentColor: string;
  position: { x: number; y: number };
  onColorChange: (color: string) => void;
  onClose: () => void;
}

// ============= CUSTOM HOOK FOR TEXT MENU LOGIC =============
const useTextMenu = (canvas: fabric.Canvas | null) => {
  const [textMenuState, setTextMenuState] = useState<TextMenuState>({
    isOpen: false,
    selectedTextObject: null,
    triggeredBy: 'none'
  });

  const [textProperties, setTextProperties] = useState<TextProperties>({
    fontFamily: 'Arial',
    fontSize: 24,
    fontWeight: 'normal',
    fontStyle: 'normal',
    textAlign: 'left',
    fill: '#000000',
    underline: false,
    linethrough: false,
    textDecoration: '',
    lineHeight: 1.2,
    charSpacing: 0,
    path: null,
    pathSide: 'left',
    pathStartOffset: 0
  });

  const [dropdownStates, setDropdownStates] = useState<DropdownStates>({
    alignment: false,
    textEffects: false,
    lineHeight: false,
    letterSpacing: false,
    curvedText: false,
  });

  // Check if object is text
  const isTextObject = useCallback((obj: any): obj is fabric.Textbox | fabric.IText => {
    return obj && (obj.type === 'textbox' || obj.type === 'i-text' || obj.type === 'text');
  }, []);

  // Extract text properties from object
  const extractTextProperties = useCallback((textObject: fabric.Textbox | fabric.IText): TextProperties => {
    return {
      fontFamily: textObject.fontFamily || 'Arial',
      fontSize: textObject.fontSize || 24,
      fontWeight: textObject.fontWeight || 'normal',
      fontStyle: textObject.fontStyle || 'normal',
      textAlign: textObject.textAlign || 'left',
      fill: textObject.fill?.toString() || '#000000',
      underline: textObject.underline || false,
      linethrough: textObject.linethrough || false,
      textDecoration: `${textObject.underline ? 'underline' : ''} ${textObject.linethrough ? 'line-through' : ''}`.trim(),
      lineHeight: textObject.lineHeight || 1.2,
      charSpacing: textObject.charSpacing || 0,
      path: null,
      pathSide: 'left',
      pathStartOffset: 0
    };
  }, []);

  // Open text menu
  const openTextMenu = useCallback((textObject: fabric.Textbox | fabric.IText, triggeredBy: 'button' | 'selection' = 'button') => {
    if (!isTextObject(textObject)) {
      console.warn('Invalid text object provided to openTextMenu');
      return;
    }

    const properties = extractTextProperties(textObject);
    setTextProperties(properties);

    setTextMenuState({
      isOpen: true,
      selectedTextObject: textObject,
      triggeredBy
    });
  }, [isTextObject, extractTextProperties]);

  // Close text menu
  const closeTextMenu = useCallback((reason: string) => {
    console.log(`Closing text menu - reason: ${reason}`);
    setTextMenuState({
      isOpen: false,
      selectedTextObject: null,
      triggeredBy: 'none'
    });
  }, []);

  // Update text property
  const updateTextProperty = useCallback((property: keyof TextProperties, value: any) => {
    if (!textMenuState.selectedTextObject || !canvas) {
      console.warn('No text object selected for property update');
      return;
    }

    console.log(`Updating ${property} to ${value}`);

    if (property === 'lineHeight') {
      const textObj = textMenuState.selectedTextObject;
      textObj.set({ lineHeight: value });

      if (!textObj.text?.includes('\n')) {
        const fontSize = textObj.fontSize || 24;
        const padding = fontSize * (value - 1) * 0.5;
        textObj.set({
          padding: padding,
          backgroundColor: textObj.backgroundColor || 'transparent'
        });
      }

      textObj.setCoords();
      textObj.initDimensions();
    } else {
      textMenuState.selectedTextObject.set({ [property]: value });
    }

    canvas.renderAll();

    setTextProperties(prev => ({
      ...prev,
      [property]: value
    }));
  }, [textMenuState.selectedTextObject, canvas]);

  // Toggle dropdown
  const toggleDropdown = useCallback((dropdownName: keyof DropdownStates) => {
    console.log(`Toggling ${dropdownName} dropdown`);
    setDropdownStates(prev => {
      const newStates = Object.keys(prev).reduce((acc, key) => {
        acc[key as keyof DropdownStates] = key === dropdownName ? !prev[key as keyof DropdownStates] : false;
        return acc;
      }, {} as DropdownStates);
      return newStates;
    });
  }, []);

  // Close all dropdowns
  const closeAllDropdowns = useCallback(() => {
    setDropdownStates({
      alignment: false,
      textEffects: false,
      lineHeight: false,
      letterSpacing: false,
      curvedText: false,
    });
  }, []);

  // Handle text decoration
  const handleTextDecoration = useCallback((decorationType: 'underline' | 'linethrough') => {
    if (!textMenuState.selectedTextObject || !canvas) return;

    const currentValue = textMenuState.selectedTextObject.get(decorationType) || false;
    const newValue = !currentValue;

    console.log(`Toggling ${decorationType}: ${currentValue} → ${newValue}`);

    textMenuState.selectedTextObject.set({ [decorationType]: newValue });
    canvas.renderAll();

    setTextProperties(prev => ({
      ...prev,
      [decorationType]: newValue,
      textDecoration: `${decorationType === 'underline' ? (newValue ? 'underline' : '') : prev.underline ? 'underline' : ''} ${decorationType === 'linethrough' ? (newValue ? 'line-through' : '') : prev.linethrough ? 'line-through' : ''}`.trim()
    }));

    closeAllDropdowns();
  }, [textMenuState.selectedTextObject, canvas, closeAllDropdowns]);

  // Toggle text case
  const toggleTextCase = useCallback(() => {
    if (!textMenuState.selectedTextObject) return;
    
    const currentText = textMenuState.selectedTextObject.text || '';
    const isUpperCase = currentText === currentText.toUpperCase();
    const newText = isUpperCase ? currentText.toLowerCase() : currentText.toUpperCase();

    console.log(`Text transform: ${isUpperCase ? 'UPPER → lower' : 'lower → UPPER'}`);
    textMenuState.selectedTextObject.set({ text: newText });
    canvas?.renderAll();
  }, [textMenuState.selectedTextObject, canvas]);

  return {
    textMenuState,
    textProperties,
    dropdownStates,
    openTextMenu,
    closeTextMenu,
    updateTextProperty,
    toggleDropdown,
    closeAllDropdowns,
    handleTextDecoration,
    toggleTextCase,
    setTextMenuState,
    setTextProperties
  };
};

// Fixed canvas size (5"×7" at 96 DPI for web display)
const CANVAS_CONFIG = {
  WIDTH: 480,   // 5 inches * 96 DPI
  HEIGHT: 672,  // 7 inches * 96 DPI
  // For high quality export (300 DPI)
  PRINT_MULTIPLIER: 3.125, // 300/96 = 3.125
  // Canvas settings
  BACKGROUND_COLOR: '#ffffff',
  // Container padding
  CONTAINER_PADDING: 40,
};

// Type definitions for better type safety
interface HistoryState {
  json: string;
  timestamp: number;
  description?: string; // For debugging
}

interface UndoRedoConfig {
  maxHistorySize: number;
  debounceDelay: number;
  compressStates: boolean;
  preserveProperties: string[];
}

// Common Actions Component
// ============= REUSABLE COMPONENTS =============
const CommonObjectActions = ({
  onDuplicate,
  onDelete,
  className = ""
}: {
  onDuplicate: () => void;
  onDelete: () => void;
  className?: string;
}) => (
  <div className={`flex items-center space-x-2pl-4 ${className}`}>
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

// ============= FLIP BUTTON COMPONENT =============
const FlipButton = ({
  isFlipped,
  onFlip,
  theme = 'purple'
}: {
  isFlipped: boolean;
  onFlip: () => void;
  theme?: 'purple' | 'green';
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

// ============= COLOR PICKER COMPONENT =============
const ColorPicker: React.FC<ColorPickerProps> = ({
  isOpen,
  currentColor,
  position,
  onColorChange,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />

      {/* Color Picker */}
      <div
        className="fixed z-50"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`
        }}
      >
        <SketchPicker
          color={currentColor}
          onChangeComplete={(color) => onColorChange(color.hex)}
          presetColors={[
            '#D0021B', '#F5A623', '#F8E71C', '#8B572A', '#7ED321',
            '#417505', '#BD10E0', '#9013FE', '#4A90E2', '#50E3C2',
            '#B8E986', '#000000', '#4A4A4A', '#9B9B9B', '#FFFFFF',
          ]}
        />
      </div>
    </>
  );
};

// ============= USEUNDOREDO HOOK =============
const useUndoRedo = (
  canvas: Canvas | null,
  config: Partial<UndoRedoConfig> = {}
) => {
  // Configuration with defaults
  const settings = useMemo<UndoRedoConfig>(() => ({
    maxHistorySize: 50,
    debounceDelay: 500,
    compressStates: false,
    preserveProperties: [
      'customType',
      'fileName',
      'stickerId',
      'stickerName',
      'originalText',
      'curvature'
    ],
    ...config
  }), [config]);

  // State management
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);

  // Refs for performance
  const historyStack = useRef<HistoryState[]>([]);
  const currentIndex = useRef<number>(-1);
  const isLocked = useRef<boolean>(false);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const lastSavedState = useRef<string>('');

  // Compare states to avoid duplicates
  const hasStateChanged = useCallback((newState: string): boolean => {
    return newState !== lastSavedState.current;
  }, []);

  // Save canvas state
  const saveState = useCallback((description?: string) => {
    if (!canvas || isLocked.current || isRestoring) {
      return;
    }

    setIsSaving(true);

    try {
      const currentState = JSON.stringify(
        (canvas.toJSON as any)(settings.preserveProperties)
      );

      if (!hasStateChanged(currentState)) {
        setIsSaving(false);
        return;
      }

      // Clear redo stack if needed
      if (currentIndex.current < historyStack.current.length - 1) {
        historyStack.current = historyStack.current.slice(0, currentIndex.current + 1);
      }

      // Add new entry
      const newEntry: HistoryState = {
        json: currentState,
        timestamp: Date.now(),
        description
      };

      historyStack.current.push(newEntry);
      currentIndex.current++;
      lastSavedState.current = currentState;

      // Manage size
      if (historyStack.current.length > settings.maxHistorySize) {
        const overflow = historyStack.current.length - settings.maxHistorySize;
        historyStack.current = historyStack.current.slice(overflow);
        currentIndex.current = Math.max(0, currentIndex.current - overflow);
      }

      setCanUndo(currentIndex.current > 0);
      setCanRedo(false);

      console.log(`[UndoRedo] Saved: ${description || 'State change'}`);
    } catch (error) {
      console.error('[UndoRedo] Save failed:', error);
    } finally {
      setIsSaving(false);
    }
  }, [canvas, isRestoring, hasStateChanged, settings]);

  // Debounced save
  const saveStateDebounced = useCallback((description?: string) => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      saveState(description);
      debounceTimer.current = null;
    }, settings.debounceDelay);
  }, [saveState, settings.debounceDelay]);

  // Undo operation
  const undo = useCallback(async (): Promise<boolean> => {
    if (!canvas || currentIndex.current <= 0) {
      return false;
    }

    isLocked.current = true;
    setIsRestoring(true);

    try {
      currentIndex.current--;
      const targetState = historyStack.current[currentIndex.current];

      canvas.discardActiveObject();
      await canvas.loadFromJSON(JSON.parse(targetState.json));
      canvas.requestRenderAll();

      setCanUndo(currentIndex.current > 0);
      setCanRedo(true);
      lastSavedState.current = targetState.json;

      console.log('[UndoRedo] Undo completed');
      return true;
    } catch (error) {
      console.error('[UndoRedo] Undo failed:', error);
      currentIndex.current++;
      return false;
    } finally {
      isLocked.current = false;
      setIsRestoring(false);
    }
  }, [canvas]);

  // Redo operation
  const redo = useCallback(async (): Promise<boolean> => {
    if (!canvas || currentIndex.current >= historyStack.current.length - 1) {
      return false;
    }

    isLocked.current = true;
    setIsRestoring(true);

    try {
      currentIndex.current++;
      const targetState = historyStack.current[currentIndex.current];

      canvas.discardActiveObject();
      await canvas.loadFromJSON(JSON.parse(targetState.json));
      canvas.requestRenderAll();

      setCanUndo(true);
      setCanRedo(currentIndex.current < historyStack.current.length - 1);
      lastSavedState.current = targetState.json;

      console.log('[UndoRedo] Redo completed');
      return true;
    } catch (error) {
      console.error('[UndoRedo] Redo failed:', error);
      currentIndex.current--;
      return false;
    } finally {
      isLocked.current = false;
      setIsRestoring(false);
    }
  }, [canvas]);

  // Clear history
  const clearHistory = useCallback(() => {
    historyStack.current = [];
    currentIndex.current = -1;
    lastSavedState.current = '';
    setCanUndo(false);
    setCanRedo(false);
  }, []);

  // Initialize canvas events
  useEffect(() => {
    if (!canvas) return;

    const initTimeout = setTimeout(() => {
      saveState('Initial state');
    }, 100);

    const handleObjectAdded = () => {
      if (!isLocked.current && !isRestoring) {
        saveStateDebounced('Object added');
      }
    };

    const handleObjectRemoved = () => {
      if (!isLocked.current && !isRestoring) {
        saveStateDebounced('Object removed');
      }
    };

    const handleObjectModified = () => {
      if (!isLocked.current && !isRestoring) {
        saveStateDebounced('Object modified');
      }
    };

    const handleTextChanged = () => {
      if (!isLocked.current && !isRestoring) {
        saveStateDebounced('Text changed');
      }
    };

    canvas.on('object:added', handleObjectAdded);
    canvas.on('object:removed', handleObjectRemoved);
    canvas.on('object:modified', handleObjectModified);
    canvas.on('text:changed', handleTextChanged);

    return () => {
      clearTimeout(initTimeout);
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }

      canvas.off('object:added', handleObjectAdded);
      canvas.off('object:removed', handleObjectRemoved);
      canvas.off('object:modified', handleObjectModified);
      canvas.off('text:changed', handleTextChanged);
    };
  }, [canvas, saveState, saveStateDebounced, isRestoring]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('input, textarea, [contenteditable="true"]')) {
        return;
      }

      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const isCtrlCmd = isMac ? e.metaKey : e.ctrlKey;

      if (isCtrlCmd && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }

      if (isCtrlCmd && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  return {
    undo,
    redo,
    saveState,
    saveStateDebounced,
    clearHistory,
    canUndo,
    canRedo,
    isSaving,
    isRestoring,
    lockHistory: (locked: boolean) => { isLocked.current = locked; }
  };
};

// ============= MOBILE BOTTOM MENU TRANSFORM COMPONENT =============
// Space-efficient single row design
interface MobileBottomMenuProps {
  // Text props
  textMenuState: TextMenuState;
  textProperties: TextProperties;
  handleTextButtonClick: () => void;
  updateTextProperty: (property: keyof TextProperties, value: any) => void;
  deleteSelectedObject: () => void;
  duplicateSelectedObject: () => void;

  // Sticker props
  openStickerMenu: () => void;
  stickerMenuState: StickerMenuState;
  selectedSticker: fabric.FabricImage | null;

  // Image props
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  selectedImage: fabric.FabricImage | null;
  flipSelectedObject: () => void;

  // Canvas
  canvas: fabric.Canvas | null;

  // Dropdown functions
  toggleDropdown: (dropdown: keyof DropdownStates) => void;
  dropdownStates: DropdownStates;
  handleTextAlignment: (alignment: 'left' | 'center' | 'right' | 'justify') => void;
  handleTextDecoration: (decoration: 'underline' | 'linethrough') => void;
  toggleTextCase: () => void;
  closeAllDropdowns: () => void;
}

const MobileBottomMenuCompact: React.FC<MobileBottomMenuProps> = ({
/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Compact version of the mobile bottom menu bar. This component is designed to
 * work on small screens and is meant to be used with the `MobileBottomMenu` component.
 * It provides a single row of buttons that can be used to edit the text properties
 * of the selected object.
 *
 * @prop {TextMenuState} textMenuState - The state of the text menu.
 * @prop {TextProperties} textProperties - The properties of the text object.
 * @prop {() => void} handleTextButtonClick - The function to call when the text button is clicked.
 * @prop {(property: keyof TextProperties, value: any) => void} updateTextProperty - The function to call when a
 *   text property is updated.
 * @prop {() => void} deleteSelectedObject - The function to call when the delete button is clicked.
 * @prop {() => void} duplicateSelectedObject - The function to call when the duplicate button is clicked.
 * @prop {() => void} openStickerMenu - The function to call when the sticker button is clicked.
 * @prop {StickerMenuState} stickerMenuState - The state of the sticker menu.
 * @prop {fabric.FabricImage | null} selectedSticker - The currently selected sticker.
 * @prop {React.RefObject<HTMLInputElement | null>} fileInputRef - The ref of the file input element.
 * @prop {fabric.FabricImage | null} selectedImage - The currently selected image.
 * @prop {() => void} flipSelectedObject - The function to call when the flip button is clicked.
 * @prop {fabric.Canvas | null} canvas - The canvas element.
 * @prop {(dropdown: keyof DropdownStates) => void} toggleDropdown - The function to call when a dropdown is toggled.
 * @prop {DropdownStates} dropdownStates - The state of the dropdowns.
 * @prop {(alignment: 'left' | 'center' | 'right' | 'justify') => void} handleTextAlignment - The function to call when the text alignment button is clicked.
 * @prop {(decoration: 'underline' | 'linethrough') => void} handleTextDecoration - The function to call when the text decoration button is clicked.
/*******  675ae97e-5f70-47e6-bb7f-01f80238df1e  *******/

  textMenuState,
  textProperties,
  handleTextButtonClick,
  updateTextProperty,
  deleteSelectedObject,
  duplicateSelectedObject,
  openStickerMenu,
  stickerMenuState,
  selectedSticker,
  fileInputRef,
  selectedImage,
  flipSelectedObject,
  canvas,
  toggleDropdown,
  dropdownStates,
  handleTextAlignment,
  handleTextDecoration,
  toggleTextCase,
  closeAllDropdowns
}) => {
  const [activePanel, setActivePanel] = useState<'menu' | 'text' | 'sticker' | 'image' | 'theme'>('menu');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Available fonts - easily extensible
  const availableFonts = [
    'Arial', 'Georgia', 'Times New Roman', 'Helvetica', 'Verdana',
    'Comic Sans MS', 'Impact', 'Trebuchet MS', 'Courier New', 'Palatino'
  ];

  // Auto-detect when objects are selected
  useEffect(() => {
    if (textMenuState.isOpen && activePanel === 'menu') {
      setActivePanel('text');
    }
  }, [textMenuState.isOpen]);

  useEffect(() => {
    if (selectedImage && activePanel === 'menu') {
      setActivePanel('image');
    }
  }, [selectedImage]);

  useEffect(() => {
    if (selectedSticker && activePanel === 'menu') {
      setActivePanel('sticker');
    }
  }, [selectedSticker]);

  const backToMenu = () => {
    setActivePanel('menu');
    setShowColorPicker(false);
    if (canvas) {
      canvas.discardActiveObject();
      canvas.renderAll();
    }
  };

  return (
    <>
      {/* Main Bottom Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
        {/* Main Menu */}
        {activePanel === 'menu' && (
          <div className="flex justify-around items-center py-2">
            <button
              onClick={() => {
                handleTextButtonClick();
                setActivePanel('text');
              }}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${textMenuState.isOpen ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
                }`}
            >
              <Type className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Text</span>
            </button>

            <button
              onClick={() => {
                openStickerMenu();
                setActivePanel('sticker');
              }}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${stickerMenuState.isOpen ? 'bg-green-50 text-green-600' : 'text-gray-600'
                }`}
            >
              <Sticker className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Sticker</span>
            </button>

            <button
              onClick={() => {
                fileInputRef.current?.click();
                setActivePanel('image');
              }}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${selectedImage ? 'bg-purple-50 text-purple-600' : 'text-gray-600'
                }`}
            >
              <Image className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Image</span>
            </button>

            {/* NEW: Theme Color Button */}
            <button
              onClick={() => setActivePanel('theme')}
              className="flex flex-col items-center p-2 rounded-lg transition-colors text-gray-600 hover:bg-gray-50"
            >
              {/* Palette/Theme Icon */}
              <Palette className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Theme</span>
            </button>
          </div>
        )}

        {/* Text Properties - Complete with ALL features */}
        {activePanel === 'text' && (
          <div className="relative">
            {/* Scroll indicator */}
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
            
            <div className="p-2 overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' }}>
              <div className="flex items-center gap-2 min-w-max">
                {/* Back/Delete */}
                <button onClick={backToMenu} className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0">
                  <X className="w-5 h-5" />
                </button>

                <button onClick={deleteSelectedObject} className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0">
                  <Trash2 className="w-5 h-5" />
                </button>

                <div className="w-px h-8 bg-gray-300 flex-shrink-0" />

                {/* Font Dropdown */}
                <select
                  value={textProperties.fontFamily}
                  onChange={(e) => updateTextProperty('fontFamily', e.target.value)}
                  className="px-2 py-1 border rounded-lg text-sm bg-white flex-shrink-0"
                  style={{ width: '80px' }}
                >
                  {availableFonts.map(font => (
                    <option key={font} value={font}>{font}</option>
                  ))}
                </select>

                <div className="w-px h-8 bg-gray-100 flex-shrink-0" />

                {/* Font Size Controls */}
                <div className="flex items-center flex-shrink-0">
                  <button
                    onClick={() => updateTextProperty('fontSize', Math.max(8, textProperties.fontSize - 2))}
                    className="w-7 h-7 flex items-center justify-center text-gray-600 border border-gray-300 rounded-l hover:bg-gray-50"
                  >
                    <span className="text-sm">−</span>
                  </button>
                  <div className="px-2 h-7 flex items-center border-t border-b border-gray-300 min-w-[35px] text-center bg-white">
                    <span className="text-sm text-gray-700 w-full">{textProperties.fontSize}</span>
                  </div>
                  <button
                    onClick={() => updateTextProperty('fontSize', Math.min(200, textProperties.fontSize + 2))}
                    className="w-7 h-7 flex items-center justify-center text-gray-600 border border-gray-300 rounded-r hover:bg-gray-50"
                  >
                    <span className="text-sm">+</span>
                  </button>
                </div>

                <div className="w-px h-8 bg-gray-100 flex-shrink-0" />

                {/* Bold */}
                <button
                  onClick={() => updateTextProperty('fontWeight', textProperties.fontWeight === 'bold' ? 'normal' : 'bold')}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors flex-shrink-0 ${textProperties.fontWeight === 'bold'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                    }`}
                  title="Bold"
                >
                  <span className="text-base font-bold">B</span>
                </button>

                {/* Italic */}
                <button
                  onClick={() => updateTextProperty('fontStyle', textProperties.fontStyle === 'italic' ? 'normal' : 'italic')}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors flex-shrink-0 ${textProperties.fontStyle === 'italic'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                    }`}
                  title="Italic"
                >
                  <span className="italic text-base font-serif">I</span>
                </button>

                {/* Underline */}
                <button
                  onClick={() => handleTextDecoration('underline')}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors flex-shrink-0 ${textProperties.underline
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                    }`}
                  title="Underline"
                >
                  <span className="underline text-base">U</span>
                </button>

                {/* Strikethrough */}
                <button
                  onClick={() => handleTextDecoration('linethrough')}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors flex-shrink-0 ${textProperties.linethrough
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                    }`}
                  title="Strikethrough"
                >
                  <span className="line-through text-base">S</span>
                </button>

                <div className="w-px h-8 bg-gray-100 flex-shrink-0" />

                {/* Color Picker */}
                <button
                  onClick={() => setShowColorPicker(!showColorPicker)}
                  className="w-8 h-8 rounded-full border-2 border-gray-300 flex-shrink-0"
                  style={{ backgroundColor: textProperties.fill }}
                  title="Text Color"
                />

                <div className="w-px h-8 bg-gray-100 flex-shrink-0" />

                {/* Text Alignment */}
                <button
                  onClick={() => {
                    const alignments: ('left' | 'center' | 'right')[] = ['left', 'center', 'right'];
                    const currentIndex = alignments.indexOf(textProperties.textAlign as any);
                    const nextIndex = (currentIndex + 1) % alignments.length;
                    updateTextProperty('textAlign', alignments[nextIndex]);
                  }}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 border border-gray-300 flex-shrink-0"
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

                {/* All Caps Toggle */} 
                <button
                  onClick={toggleTextCase}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors flex-shrink-0 ${textMenuState.selectedTextObject?.text === textMenuState.selectedTextObject?.text?.toUpperCase()
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
                    }`}
                  title="Toggle All Caps"
                >
                  <span className="text-xs font-bold">Aa</span>
                </button>

                <div className="w-px h-8 bg-gray-100 flex-shrink-0" />

                {/* Line Height */}
                <span className="text-xs text-gray-600 flex-shrink-0">LH</span>
                <div className="flex items-center flex-shrink-0">
                  <button
                    onClick={() => updateTextProperty('lineHeight', Math.max(0.5, textProperties.lineHeight - 0.1))}
                    className="w-6 h-6 flex items-center justify-center text-gray-600 border border-gray-300 rounded-l hover:bg-gray-50"
                  >
                    <span className="text-sm">−</span>
                  </button>
                  <div className="px-2 h-6 flex items-center border-t border-b border-gray-300 min-w-[30px] text-center bg-white">
                    <span className="text-xs text-gray-700 w-full">{textProperties.lineHeight.toFixed(1)}</span>
                  </div>
                  <button
                    onClick={() => updateTextProperty('lineHeight', Math.min(3, textProperties.lineHeight + 0.1))}
                    className="w-6 h-6 flex items-center justify-center text-gray-600 border border-gray-300 rounded-r hover:bg-gray-50"
                  >
                    <span className="text-sm">+</span>
                  </button>
                </div>

                {/* Letter Spacing */}
                <span className="text-xs text-gray-600 flex-shrink-0">LS</span>
                <div className="flex items-center flex-shrink-0">
                  <button
                    onClick={() => updateTextProperty('charSpacing', Math.max(-50, textProperties.charSpacing - 5))}
                    className="w-6 h-6 flex items-center justify-center text-gray-600 border border-gray-300 rounded-l hover:bg-gray-50"
                  >
                    <span className="text-sm">−</span>
                  </button>
                  <div className="px-2 h-6 flex items-center border-t border-b border-gray-300 min-w-[35px] text-center bg-white">
                    <span className="text-xs text-gray-700 w-full">{textProperties.charSpacing}</span>
                  </div>
                  <button
                    onClick={() => updateTextProperty('charSpacing', Math.min(200, textProperties.charSpacing + 5))}
                    className="w-6 h-6 flex items-center justify-center text-gray-600 border border-gray-300 rounded-r hover:bg-gray-50"
                  >
                    <span className="text-sm">+</span>
                  </button>
                </div>

                <div className="w-px h-8 bg-gray-100 flex-shrink-0" />

                {/* Duplicate */}
                <button
                  onClick={duplicateSelectedObject}
                  className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                  title="Duplicate"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Image Properties - Compact Single Row */}
        {activePanel === 'image' && (
          <div className="p-2">
            <div className="flex items-center justify-between gap-2">
              <button onClick={backToMenu} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-6 h-6" />
              </button>

              <button onClick={deleteSelectedObject} className="p-2 hover:bg-gray-100 rounded-lg">
                <Trash2 className="w-6 h-6" />
              </button>

              <button onClick={flipSelectedObject} className="px-3 py-1 rounded-lg hover:bg-gray-50">
                <FlipHorizontal className="w-6 h-6" strokeWidth={1.5} />
              </button>

              <button onClick={duplicateSelectedObject} className="px-3 py-1 rounded-lg hover:bg-gray-50">
                <Copy className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}

        {/* Sticker Properties - Compact Single Row */}
        {activePanel === 'sticker' && (
          <div className="p-2">
            <div className="flex items-center justify-between gap-2">
              <button onClick={backToMenu} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-6 h-6" />
              </button>

              <button onClick={deleteSelectedObject} className="p-2 hover:bg-gray-100 rounded-lg">
                <Trash2 className="w-6 h-6" />
              </button>
              {/* <div className="w-px h-8 bg-gray-100" /> */}

              <button onClick={flipSelectedObject} className="px-3 py-1 rounded-lg hover:bg-gray-50">
                <FlipHorizontal className="w-6 h-6" strokeWidth={1.5} />
              </button>

              <button onClick={duplicateSelectedObject} className="px-3 py-1 rounded-lg hover:bg-gray-50">
                <Copy className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}

        {/* Theme Color Panel */}
        {activePanel === 'theme' && (
          <div className="p-2">
            <div className="flex items-center gap-2">
              {/* Back Button */}
              <button onClick={backToMenu} className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0">
                <X className="w-5 h-5" />
              </button>

              <div className="w-px h-8 bg-gray-100 flex-shrink-0" />

              {/* Theme color label */}
              <span className="text-sm font-medium flex-shrink-0">Theme color</span>

              <div className="w-px h-8 bg-gray-100 flex-shrink-0" />

              {/* Color options */}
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
                    className={`w-8 h-8 rounded-full border-2 flex-shrink-0 ${canvas?.backgroundColor === color ? 'border-blue-500' : 'border-gray-300'
                      }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Color Picker Popup - Shows above the bar */}
      {showColorPicker && activePanel === 'text' && (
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
                    updateTextProperty('fill', color);
                    setShowColorPicker(false);
                  }}
                  className={`w-10 h-10 rounded-lg border-2 ${textProperties.fill === color ? 'border-blue-500' : 'border-gray-300'
                    }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// ============= UPDATED MOBILE STICKER BOTTOM PANEL =============
// Only closes when clicking backdrop/canvas, NOT when selecting sticker

const MobileStickerPanel = ({
  isOpen,
  onClose,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  getFilteredStickers,
  loadStickerImage,
  isLoadingSticker,
  stickerCategories,
}: {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  getFilteredStickers: () => any[];
  loadStickerImage: (sticker: any) => void;
  isLoadingSticker: boolean;
  stickerCategories: any[];
}) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
    }
  }, [isOpen]);

  if (!isOpen && !isAnimating) return null;

  return (
    <>
      {/* Backdrop - Clicking here closes the panel */}
      <div
        className={`sm:hidden fixed inset-0 z-40 ${isOpen ? '' : 'pointer-events-none'
          }`}
        onClick={onClose} // ← This closes when clicking on canvas/backdrop
      />

      {/* Mobile Bottom Sheet Panel */}
      <div
        className={`sm:hidden fixed bottom-0 left-0 right-0 bg-white shadow-2xl z-50 transition-transform duration-300 ${isOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        style={{
          height: '55vh',  // Fixed height instead of maxHeight
          boxShadow: '0 -2px 10px rgba(0,0,0,0.1)' // Lighter shadow 
        }}
        onTransitionEnd={() => {
          if (!isOpen) setIsAnimating(false);
        }}
      >
        {/* Handle bar */}
        <div className="flex justify-center py-2">
          <div className="w-12 h-1 bg-gray-300 rounded-full" />
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search stickers..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-green-500"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-4 pb-3">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {stickerCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => onSelectCategory(category.name)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === category.name
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Stickers Grid */}
        <div className="flex-1 overflow-y-auto px-4 pb-4" style={{ maxHeight: 'calc(75vh - 140px)' }}>
          {/* Loading State */}
          {isLoadingSticker && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
              <div className="flex items-center space-x-2 text-green-600">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-green-600 border-t-transparent"></div>
                <span className="text-sm">Adding sticker...</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-4 gap-3">
            {getFilteredStickers().map((sticker) => (
              <button
                key={sticker.id}
                onClick={() => {
                  loadStickerImage(sticker);

                }}
                disabled={isLoadingSticker}
                className="aspect-square bg-white rounded-lg border border-gray-200 p-2 hover:border-green-400 hover:shadow-md transition-all disabled:opacity-50 active:scale-95"
              >
                <img
                  src={sticker.url}
                  alt={sticker.name}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
          </div>

          {/* Empty State */}
          {getFilteredStickers().length === 0 && !isLoadingSticker && (
            <div className="text-center py-8">
              <p className="text-gray-500">No stickers found</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// styles/theme.ts
export const theme = {
  colors: {
    // Primary - Cyan/Turquoise (Like GreetingsIsland)
    primary: {
      50: '#ecfeff',
      100: '#cffafe',
      200: '#a5f3fc',
      300: '#67e8f9',
      400: '#22d3ee',
      500: '#06b6d4',  // Main primary - Cyan
      600: '#0891b2',
      700: '#0e7490',
      800: '#155e75',
      900: '#164e63',
    },

    // Secondary - Warm Purple/Pink
    secondary: {
      50: '#fdf2f8',
      100: '#fce7f3',
      200: '#fbcfe8',
      300: '#f9a8d4',
      400: '#f472b6',
      500: '#ec4899',  // Secondary
      600: '#db2777',
      700: '#be185d',
      800: '#9d174d',
      900: '#831843',
    },

    // Accent - Coral/Orange
    accent: {
      50: '#fff7ed',
      100: '#ffedd5',
      200: '#fed7aa',
      300: '#fdba74',
      400: '#fb923c',
      500: '#f97316',  // Accent
      600: '#ea580c',
      700: '#c2410c',
      800: '#9a3412',
      900: '#7c2d12',
    },

    // Neutral - Grays
    gray: {
      50: '#fafafa',
      100: '#f4f4f5',
      200: '#e4e4e7',
      300: '#d4d4d8',
      400: '#a1a1aa',
      500: '#71717a',
      600: '#52525b',
      700: '#3f3f46',
      800: '#27272a',
      900: '#18181b',
    },

    // Semantic colors
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  }
};

const Editor = () => {
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [canvasScale, setCanvasScale] = useState(1);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [selectedSticker, setSelectedSticker] = useState<fabric.FabricImage | null>(null);

  // ADD THESE NEW STATE VARIABLES
  const [colorPickerState, setColorPickerState] = useState({
    isOpen: false,
    position: { x: 0, y: 0 },
    currentColor: '#000000',
    target: null as 'text' | 'sticker' | null
  });

  // USE THE CUSTOM HOOK FOR TEXT MENU LOGIC
  const {
    textMenuState,
    textProperties,
    dropdownStates,
    openTextMenu,
    closeTextMenu,
    updateTextProperty,
    toggleDropdown,
    closeAllDropdowns,
    handleTextDecoration,
    toggleTextCase,
    setTextMenuState,
    setTextProperties
  } = useTextMenu(canvas);

  //Add these state variables
  const [stickerMenuState, setStickerMenuState] = useState<StickerMenuState>({
    isOpen: false,
    selectedCategory: 'Children',
    searchQuery: '',
  });

  const [isLoadingSticker, setIsLoadingSticker] = useState(false);

  //IMAGE UPLOAD: State and ref for image functionality
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<fabric.FabricImage | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Add this after your textProperties state
  const [currentCurvature, setCurrentCurvature] = useState(0);
  const [curvedTextGroup, setCurvedTextGroup] = useState<fabric.Group | null>(null);

  const [isExportDropdownOpen, setIsExportDropdownOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportingFormat, setExportingFormat] = useState<'pdf' | 'image' | null>(null);
  const exportDropdownRef = useRef<HTMLDivElement>(null);

  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false);
  const [showAdvancedPicker, setShowAdvancedPicker] = useState(false);

  // ADD THIS NEW HOOK USAGE:
  const {
    undo,
    redo,
    saveState,
    saveStateDebounced,
    clearHistory,
    canUndo,
    canRedo,
    isSaving,
    isRestoring,
    lockHistory
  } = useUndoRedo(canvas, {
    maxHistorySize: 50,
    debounceDelay: 500,
    preserveProperties: [
      'customType',
      'fileName',
      'stickerId',
      'stickerName',
      'originalText',
      'curvature'
    ]
  });
  const [isDraftSaving, setIsDraftSaving] = useState(false);
  const [showMobileSubmenu, setShowMobileSubmenu] = useState(false);

  //Add mock data
  const mockStickers: StickerItem[] = [
    // Children stickers
    {
      id: 'child1',
      name: 'Happy Boy',
      url: 'https://cdn-icons-png.flaticon.com/256/3048/3048425.png',
      category: 'children',
      tags: ['happy', 'child', 'boy'],
      width: 150,
      height: 150
    },
    // Animals stickers
    {
      id: 'animal1',
      name: 'Cat',
      url: 'https://cdn-icons-png.flaticon.com/256/1998/1998592.png',
      category: 'animals',
      tags: ['cat', 'pet', 'kitten'],
      width: 150,
      height: 150
    },
    // Birthday stickers
    {
      id: 'birthday1',
      name: 'Birthday Cake',
      url: 'https://cdn-icons-png.flaticon.com/256/3558/3558830.png',
      category: 'birthday',
      tags: ['cake', 'party', 'celebration'],
      width: 150,
      height: 150
    },

    // Emoji stickers
    {
      id: 'emoji1',
      name: 'Happy Face',
      url: 'https://cdn-icons-png.flaticon.com/256/742/742751.png',
      category: 'emoji',
      tags: ['happy', 'smile', 'joy'],
      width: 150,
      height: 150
    }
  ];

  const stickerCategories: StickerCategory[] = [
    { id: 'children', name: 'Children', icon: '👶', count: 12 },
    { id: 'animals', name: 'Animals', icon: '🐱', count: 8 },
    { id: 'birthday', name: 'Birthday', icon: '🎂', count: 10 },
    { id: 'emoji', name: 'Emoji', icon: '😊', count: 15 },
  ];

  // Ref to prevent double-triggering
  const isProcessingSelection = useRef(false);

  // Available fonts - easily extensible
  const availableFonts = [
    'Arial', 'Georgia', 'Times New Roman', 'Helvetica', 'Verdana',
    'Comic Sans MS', 'Impact', 'Trebuchet MS', 'Courier New', 'Palatino'
  ];

  // Templates configuration
  const staticTemplates = [
    {
      name: 'Static Template',
      backgroundImg: 'https://images.greetingsisland.com/images/invitations/wedding/sprig%20sprays.jpg?auto=compress',
      json: {
        "version": "6.7.1",
        "objects": [
          {
            "type": "textbox",
            "left": 240,
            "top": 200,
            "width": 300,
            "text": "Invited",
            "fontSize": 48,
            "fill": "#7f8c8d",
            "fontFamily": "Georgia",
            "fontWeight": "bold",
            "originX": "center",
            "originY": "center",
            "textAlign": "center",
            "editable": true,
            "selectable": true,
            "evented": true,
            "hasControls": true,
            "hasBorders": true
          },
          {
            "type": "textbox",
            "left": 245,
            "top": 270,
            "width": 400,
            "text": "Join us on our special day",
            "fontSize": 24,
            "fill": "#7f8c8d",
            "fontFamily": "Georgia",
            "originX": "center",
            "originY": "center",
            "textAlign": "center",
            "editable": true,
            "selectable": true,
            "evented": true,
            "hasControls": true,
            "hasBorders": true
          }
        ],
        "background": "white"
      }
    }
    //add more here
  ];

  // Dynamic color palettes
  const designColors = [
    '#1a1a1a', '#fbbf24', '#14b8a6', '#ef4444', '#22c55e'
  ];

  const defaultColors = [
    '#f59e0b', '#3b82f6', '#000000', '#ffffff', '#a855f7', '#881337',
    '#fbbf24', '#ec4899', '#ef4444', '#dc2626', '#92400e', '#fb923c',
    '#a16207', '#ca8a04', '#eab308', '#84cc16', '#65a30d', '#16a34a',
    '#059669', '#0d9488', '#06b6d4', '#0284c7', '#2563eb', '#4f46e5',
    '#7c3aed', '#9333ea', '#c026d3', '#db2777', '#e11d48', '#f43f5e',
    '#64748b', '#94a3b8', '#cbd5e1', '#e2e8f0', '#f8fafc', '#fef3c7',
    '#22c55e', '#881337'
  ];

  const foilColors = [
    '#b8860b', '#cd853f', '#4682b4', '#b0c4de', '#dc143c', '#bc8f8f',
    '#808080'
  ];

  const glitterColors = [
    '#ffd700', '#c0c0c0', '#000000', '#00ffff', '#ff1493', '#ff69b4'
  ];

  // Helper function to check if object is text (for local use)
  const isTextObject = useCallback((obj: any): obj is fabric.Textbox | fabric.IText => {
    return obj && (obj.type === 'textbox' || obj.type === 'i-text');
  }, []);

  // Wrapper for openTextMenu to handle curvature state
  const handleOpenTextMenu = useCallback((textObject: fabric.Textbox | fabric.IText | null, triggeredBy: 'button' | 'selection' = 'button') => {
    if (!textObject) return;
    
    console.log(`Opening text menu - triggered by: ${triggeredBy}`);
    
    // Check if text object already has curved text data
    const curvature = (textObject as any).curvature || 0;
    if (curvature !== 0) {
      setCurrentCurvature(curvature);
    }

    openTextMenu(textObject, triggeredBy);
  }, [openTextMenu]);

  // ============= UNIFIED DELETE FUNCTION =============
  const deleteSelectedObject = useCallback(() => {
    if (!canvas) {
      console.warn('Canvas not initialized');
      return;
    }

    const activeObject = canvas.getActiveObject();

    if (!activeObject) {
      console.warn('No object selected for deletion');
      return;
    }

    const objectType = activeObject.type;
    console.log(`Deleting ${objectType}`);

    canvas.remove(activeObject);
    canvas.discardActiveObject();
    canvas.requestRenderAll();

    // Clear selection states based on object type
    if (objectType === 'image') {
      setSelectedImage(null);
    } else if (objectType === 'textbox' || objectType === 'i-text') {
      closeTextMenu('object_deleted');
    }

    console.log(`${objectType} deleted successfully`);
  }, [canvas, closeTextMenu]);

  // ============= UNIFIED DUPLICATE FUNCTION =============
  const duplicateSelectedObject = useCallback(() => {
    if (!canvas) {
      console.warn('Canvas not initialized');
      return;
    }

    const activeObject = canvas.getActiveObject();

    if (!activeObject) {
      console.warn('No object selected for duplication');
      return;
    }

    console.log(`Duplicating ${activeObject.type}`);

    // Clone the object
    activeObject.clone().then((cloned: any) => {
      // Offset the clone so it's visible
      cloned.set({
        left: (activeObject.left || 0) + 20,
        top: (activeObject.top || 0) + 20,
        evented: true,
      });

      // Add to canvas
      canvas.add(cloned);
      canvas.setActiveObject(cloned);
      canvas.requestRenderAll();

      // Update selection state based on type
      if (cloned.type === 'image') {
        setSelectedImage(cloned);
      } else if (cloned.type === 'textbox' || cloned.type === 'i-text') {
        handleOpenTextMenu(cloned, 'selection');
      }

      console.log(`${cloned.type} duplicated successfully`);
    });
  }, [canvas, openTextMenu]);

  const handleObjectSelection = useCallback((selectedObjects: fabric.FabricObject[]) => {
    if (isProcessingSelection.current) return;
    isProcessingSelection.current = true;

    try {
      console.log('Processing selection:', selectedObjects);

      if (selectedObjects.length === 0) {
        console.log('No objects selected');
        closeTextMenu('selection_cleared');
        setSelectedImage(null);
        setSelectedSticker(null);
        return;
      }

      const firstSelected = selectedObjects[0];

      if (isTextObject(firstSelected)) {
        console.log('Text object selected');
        handleOpenTextMenu(firstSelected, 'selection');
        setSelectedImage(null);
        setSelectedSticker(null);
      } else if (firstSelected.type === 'image') {
        // Check if it's a sticker or regular image
        const customType = firstSelected.get('customType');

        if (customType === 'sticker') {
          console.log('Sticker selected');
          closeTextMenu('sticker_selected');
          setSelectedImage(null);
          setSelectedSticker(firstSelected as fabric.FabricImage);
        } else {
          console.log('Image selected');
          closeTextMenu('image_selected');
          setSelectedSticker(null);
          setSelectedImage(firstSelected as fabric.FabricImage);
        }
      } else {
        console.log('Other object selected');
        closeTextMenu('non_text_selected');
        setSelectedImage(null);
        setSelectedSticker(null);
      }
    } finally {
      setTimeout(() => {
        isProcessingSelection.current = false;
      }, 100);
    }
  }, [isTextObject, openTextMenu, closeTextMenu]);

  // Initialize canvas with comprehensive event handling
  useEffect(() => {
    const canvasInstance = new fabric.Canvas('greetingCanvas', {
      width: CANVAS_CONFIG.WIDTH,
      height: CANVAS_CONFIG.HEIGHT,
      backgroundColor: CANVAS_CONFIG.BACKGROUND_COLOR,

      // Fabric.js specific settings
      renderOnAddRemove: true,
      preserveObjectStacking: true,

      // Selection styling
      selectionColor: 'rgba(37, 99, 235, 0.1)',
      selectionBorderColor: '#2563eb',
      selectionLineWidth: 2,

      // Controls styling
      borderColor: '#2563eb',
      cornerColor: '#2563eb',
      cornerSize: 8,
      transparentCorners: false,

      // Enable all interactions
      selection: true,
      hasControls: true,
      hasBorders: true,

    });
    setCanvas(canvasInstance);
    console.log('Canvas initialized');

    // Selection events - using the new selection
    canvasInstance.on('selection:created', (e) => {
      console.log('SELECTION CREATED EVENT:', e);
      const selected = e.selected || [];
      handleObjectSelection(selected);
    });

    canvasInstance.on('selection:updated', (e) => {
      console.log('SELECTION UPDATED EVENT:', e);
      const selected = e.selected || [];
      handleObjectSelection(selected);
    });

    canvasInstance.on('selection:cleared', (e) => {
      console.log('SELECTION CLEARED EVENT:', e);
      handleObjectSelection([]);
    });

    // Text editing events
    canvasInstance.on('text:editing:entered', (e) => {
      console.log('Text editing entered:', e.target);
    });

    canvasInstance.on('text:editing:exited', (e) => {
      console.log('✅ Text editing exited:', e.target);
      canvasInstance.renderAll();
    });

    canvasInstance.on('text:changed', (e) => {
      console.log('Text changed:', e.target);
    });

    canvasInstance.on('object:modified', (e) => {
      console.log('Object modified:', e.target);
    });

    // Cleanup
    return () => {
      canvasInstance.dispose();
      console.log('Canvas disposed');
    };
  }, [handleObjectSelection]);

  // ============================================
  // RESPONSIVE SCALING FOR CONTAINER
  // ============================================


  useEffect(() => {
    console.log('Updating canvas scale');
    const updateCanvasScale = () => {
      if (!canvasContainerRef.current || !canvas) return;

      const container = canvasContainerRef.current;
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;

      // Check if mobile device
      const isMobile = window.innerWidth <= 768;

      // IMPORTANT: Different padding for mobile vs desktop
      const padding = isMobile ? 16 : 40; // Very small padding on mobile

      // Calculate available space
      const availableWidth = containerWidth - (padding * 2);
      const availableHeight = containerHeight - (padding * 2);

      // Calculate scale to fit canvas in container
      const scaleX = availableWidth / CANVAS_CONFIG.WIDTH;
      const scaleY = availableHeight / CANVAS_CONFIG.HEIGHT;

      // Use smaller scale to ensure canvas fits
      const scale = Math.min(scaleX, scaleY);

      // No maximum limit for mobile - let it scale to fit
      setCanvasScale(scale);
    };

    // Initial scale
    updateCanvasScale();

    // Update on resize with debounce
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(updateCanvasScale, 100);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [canvas]);

  // USE CASE: Template loading with proper cleanup
  const loadTemplate = useCallback((templateName: string) => {
    const template = staticTemplates.find(t => t.name === templateName);

    if (template && canvas) {
      console.log('Loading template:', templateName);
      // ADD THIS LINE:
      lockHistory(true);

      // Close any open text menu first
      closeTextMenu('template_loading');

      canvas.clear();
      console.log('Canvas cleared');

      canvas.loadFromJSON(template.json)
        .then(() => {
          console.log('Template JSON loaded');

          // Configure all objects properly
          canvas.getObjects().forEach((obj, index) => {
            if (isTextObject(obj)) {
              obj.set({
                selectable: true,
                evented: true,
                hasControls: true,
                hasBorders: true,
                editable: true,
                lockMovementX: false,
                lockMovementY: false
              });
              console.log(`Text object ${index} configured for editing`);
            }
          });

          canvas.requestRenderAll();
          console.log('Template loaded and rendered');

          lockHistory(false);
          saveState(`Template loaded: ${templateName}`);
        })
        .catch((error) => {
          console.error(' Error loading template:', error);
          lockHistory(false);
        });

      // Load background image
      if (template.backgroundImg) {
        fabric.FabricImage.fromURL(template.backgroundImg, { crossOrigin: 'anonymous' })
          .then((img) => {
            if (canvas.width && canvas.height && img.width && img.height) {
              const scaleX = canvas.width / img.width;
              const scaleY = canvas.height / img.height;
              img.set({
                scaleX: scaleX,
                scaleY: scaleY,
                left: 0,
                top: 0,
                selectable: false,
                evented: false
              });
              canvas.backgroundImage = img;
              canvas.renderAll();
              console.log('🖼️ Background image loaded');
            }
          })
          .catch((error) => {
            console.error('Error loading background image:', error);
          });
      }

      setSelectedTemplate(templateName);
    }
  }, [canvas, closeTextMenu, isTextObject, lockHistory, saveState]);

  // USE CASE: Text button click - opens menu and adds textbox
  const handleTextButtonClick = useCallback(() => {
    console.log('TEXT BUTTON CLICKED!');

    if (!canvas) {
      console.warn('Canvas not ready');
      return;
    }

    // Create new text object
    const textObject = new fabric.Textbox('Click to edit text', {
      left: Math.random() * 300 + 100, // Random position to avoid overlap
      top: Math.random() * 200 + 100,
      width: 200,
      fontSize: 24,
      fill: '#000000',
      fontFamily: 'Arial',
      editable: true,
      selectable: true,
      evented: true,
      hasControls: true,
      hasBorders: true
    });

    canvas.add(textObject);
    canvas.setActiveObject(textObject);
    canvas.renderAll();
    
    // Open the text menu for the new text object
    handleOpenTextMenu(textObject, 'button');

    console.log('New text object added and selected');
  }, [canvas, handleOpenTextMenu]);

  // updateTextProperty is now provided by the custom hook



  // Dropdown management functions are now provided by the custom hook

  // NEW: Handle text alignment with centralized dropdown management
  const handleTextAlignment = useCallback((alignment: 'left' | 'center' | 'right' | 'justify') => {
    console.log(`Setting text alignment to: ${alignment}`);
    updateTextProperty('textAlign', alignment);
    closeAllDropdowns();
  }, [updateTextProperty, closeAllDropdowns]);

  // Text decoration handling is now provided by the custom hook



  // NEW: Add these functions
  const openStickerMenu = useCallback(() => {
    console.log('Opening sticker menu');
    setStickerMenuState(prev => ({ ...prev, isOpen: true }));
    closeTextMenu('sticker_menu_opened');
  }, [closeTextMenu]);

  const closeStickerMenu = useCallback((reason: string) => {
    console.log(`Closing sticker menu - reason: ${reason}`);
    setStickerMenuState(prev => ({ ...prev, isOpen: false }));
  }, []);

  const selectStickerCategory = useCallback((categoryId: string) => {
    setStickerMenuState(prev => ({ ...prev, selectedCategory: categoryId }));
  }, []);

  const searchStickers = useCallback((query: string) => {
    setStickerMenuState(prev => ({ ...prev, searchQuery: query }));
  }, []);

  const getFilteredStickers = useCallback(() => {
    return mockStickers.filter(sticker =>
      sticker.category.toLowerCase() === stickerMenuState.selectedCategory.toLowerCase()
    );
  }, [stickerMenuState.selectedCategory]);

  const addStickerToCanvas = useCallback(async (sticker: StickerItem) => {
    if (!canvas) return;
    setIsLoadingSticker(true);

    try {
      console.log('Loading sticker:', sticker.name, 'from URL:', sticker.url);

      // Load the sticker image from URL
      fabric.FabricImage.fromURL(sticker.url, { crossOrigin: 'anonymous' })
        .then((img) => {
          // Calculate size - default to 100px or use sticker dimensions
          const maxSize = 120;
          const scale = maxSize / Math.max(img.width || 1, img.height || 1);

          // Position randomly but within canvas bounds
          const padding = 50;
          const maxLeft = (canvas.width || 800) - maxSize - padding;
          const maxTop = (canvas.height || 600) - maxSize - padding;

          img.set({
            left: Math.random() * maxLeft + padding,
            top: Math.random() * maxTop + padding,
            scaleX: scale,
            scaleY: scale,
            selectable: true,
            evented: true,
            hasControls: true,
            hasBorders: true,
          });

          // IMPORTANT: Set custom type as 'sticker'
          img.set('customType', 'sticker');  // <-- THIS IS THE KEY
          img.set('stickerId', sticker.id);
          img.set('stickerName', sticker.name);

          canvas.add(img);
          canvas.setActiveObject(img);
          canvas.renderAll();

          // Set as selected sticker to show submenu
          setSelectedSticker(img);

          console.log('Sticker added successfully:', sticker.name);
          // commented out cause it is not used
          // closeStickerMenu('sticker_added');
        })
        .catch((error) => {
          console.error('Error loading sticker image:', error);
          alert('Failed to load sticker. Please try again.');
        })
        .finally(() => {
          setIsLoadingSticker(false);
        });
    } catch (error) {
      console.error('Error in addStickerToCanvas:', error);
      setIsLoadingSticker(false);
    }
  }, [canvas]);


  const loadStickerImage = useCallback(async (sticker: StickerItem) => {
    return addStickerToCanvas(sticker);
  }, [addStickerToCanvas]);


  // NEW: Handle font size with better UX
  const handleFontSizeChange = useCallback((delta: number) => {
    const currentSize = textProperties.fontSize;
    const newSize = Math.max(8, Math.min(200, currentSize + delta));
    console.log(`Font size: ${currentSize}px → ${newSize}px (${delta > 0 ? '+' : ''}${delta})`);
    updateTextProperty('fontSize', newSize);
  }, [textProperties.fontSize, updateTextProperty]);

  // NEW: Handle line height adjustments
  // const handleLineHeightChange = useCallback((delta: number) => {
  //   const currentLineHeight = textProperties.lineHeight;
  //   const newLineHeight = Math.max(0.5, Math.min(3, currentLineHeight + delta));
  //   console.log(`Line height: ${currentLineHeight} → ${newLineHeight} (${delta > 0 ? '+' : ''}${delta})`);
  //   updateTextProperty('lineHeight', newLineHeight);
  // }, [textProperties.lineHeight, updateTextProperty]);

  const handleLineHeightChange = useCallback((delta: number) => {
    const newValue = Math.max(0.5, Math.min(3, textProperties.lineHeight + delta));
    updateTextProperty('lineHeight', newValue);
  }, [textProperties.lineHeight, updateTextProperty]);

  // NEW: Handle line height slider change
  // const handleLineHeightSlider = useCallback((value: number) => {
  //   console.log(`Line height slider: ${textProperties.lineHeight} → ${value}`);
  //   updateTextProperty('lineHeight', value);
  // }, [textProperties.lineHeight, updateTextProperty]);

  const handleLineHeightSlider = useCallback((value: number) => {
    updateTextProperty('lineHeight', value);
  }, [updateTextProperty]);

  // NEW: Handle letter spacing adjustments
  const handleLetterSpacingChange = useCallback((delta: number) => {
    const currentSpacing = textProperties.charSpacing;
    const newSpacing = Math.max(-50, Math.min(200, currentSpacing + delta));
    console.log(`Letter spacing: ${currentSpacing} → ${newSpacing} (${delta > 0 ? '+' : ''}${delta})`);
    updateTextProperty('charSpacing', newSpacing);
  }, [textProperties.charSpacing, updateTextProperty]);

  // NEW: Handle letter spacing slider
  const handleLetterSpacingSlider = useCallback((value: number) => {
    console.log(`Letter spacing slider: ${textProperties.charSpacing} → ${value}`);
    updateTextProperty('charSpacing', value);
  }, [textProperties.charSpacing, updateTextProperty]);

  // NEW: Create curved text path
  const createCurvedTextPath = useCallback((curvature: number) => {
    if (!textMenuState.selectedTextObject || !canvas) return;

    console.log(`Creating curved text with curvature: ${curvature}`);

    // Create a simple arc path based on curvature
    const width = 200;
    const height = Math.abs(curvature * 50);
    const path = curvature === 0
      ? `M 0 0 L ${width} 0` // Straight line
      : `M 0 0 Q ${width / 2} ${curvature > 0 ? -height : height} ${width} 0`; // Quadratic curve

    try {
      // In a full implementation, you'd use fabric.Text with a custom path
      textMenuState.selectedTextObject.set({
        charSpacing: curvature * 5, // Simulate curve with spacing
        skewY: curvature * 2, // Add slight skew for curve effect
      });

      canvas.renderAll();

      // Update properties
      setTextProperties(prev => ({
        ...prev,
        path: path,
        pathStartOffset: 0,
      }));

      console.log('Curved text effect applied');
    } catch (error) {
      console.error('Error creating curved text:', error);
    }
  }, [textMenuState.selectedTextObject, canvas, updateTextProperty])


  // IMAGE UPLOAD: Handle image upload from device
  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !canvas) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      alert('Image size should be less than 5MB');
      return;
    }

    setIsUploadingImage(true); // Show loading state

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataURL = e.target?.result as string;

      console.log('Uploading image:', file.name);

      fabric.FabricImage.fromURL(dataURL)
        .then((img) => {
          // Calculate scale to fit in canvas
          const maxWidth = (canvas.width || 800) * 0.5;
          const maxHeight = (canvas.height || 600) * 0.5;
          const scale = Math.min(
            maxWidth / (img.width || 1),
            maxHeight / (img.height || 1),
            1 // Don't scale up
          );

          img.set({
            left: 100,
            top: 100,
            scaleX: scale,
            scaleY: scale,
            selectable: true,
            evented: true,
            hasControls: true,
            hasBorders: true,
          });

          // Add custom properties
          img.set('customType', 'uploaded-image');
          img.set('fileName', file.name);

          canvas.add(img);
          canvas.setActiveObject(img);
          canvas.renderAll();

          // Set as selected image to show submenu
          setSelectedImage(img);

          console.log('Image uploaded successfully');
          setIsUploadingImage(false);
        })
        .catch((error) => {
          console.error('Error loading image:', error);
          alert('Failed to load image. Please try again.');
          setIsUploadingImage(false);
        });
    };

    reader.readAsDataURL(file);

    // Reset input value to allow re-uploading same file
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [canvas]);


  // ============= COMMON FLIP FUNCTION =============
  const flipSelectedObject = useCallback(() => {
    if (!canvas) {
      console.warn('⚠️ Canvas not initialized');
      return;
    }

    // Get the currently active object (could be image or sticker)
    const activeObject = canvas.getActiveObject();

    if (!activeObject || activeObject.type !== 'image') {
      console.warn('⚠️ No image/sticker selected for flip');
      return;
    }

    const currentFlipX = activeObject.flipX || false;
    activeObject.set('flipX', !currentFlipX);
    canvas.renderAll();

    const objectType = activeObject.get('customType') || 'image';
    console.log(`${objectType} flipped: ${!currentFlipX ? 'Flipped' : 'Normal'}`);
  }, [canvas]);

  const handleColorPickerChange = (color: string) => {
    if (colorPickerState.target === 'sticker') {
      const activeObject = canvas?.getActiveObject();
      if (activeObject && activeObject.type === 'image') {
        // For Fabric.js v6, use one of these approaches:

        // OPTION 1: Simple color overlay (recommended)
        activeObject.set({
          // This creates a color overlay effect
          backgroundColor: color,
          opacity: 0.8  // Adjust opacity to control tint strength
        });
        canvas?.renderAll();

        // OR OPTION 2: Use fill property for SVG-like coloring
        // activeObject.set('fill', color);
        // canvas?.renderAll();
      }
    }
  };

  // Additional existing functions (condensed for space)
  // const generateImagePreview = () => {
  //   if (canvas) {
  //     const dataURL = canvas.toDataURL({ format: 'png', multiplier: 2, quality: 0.8 });
  //     setImagePreview(dataURL);
  //   }
  // };


  // ============================================
  // Export Functions
  // ============================================
  const exportAsPDF = async () => {
    if (!canvas) {
      console.error('Canvas not initialized');
      alert('Please wait for canvas to load');
      return;
    }

    setIsExporting(true);
    setExportingFormat('pdf');

    try {
      // Small delay for UI update
      await new Promise(resolve => setTimeout(resolve, 100));

      // Deselect all objects for clean export
      canvas.discardActiveObject();
      canvas.renderAll();

      // Get canvas dimensions
      const canvasWidth = canvas.getWidth();
      const canvasHeight = canvas.getHeight();

      // Calculate PDF dimensions to maintain aspect ratio
      // Using A4 as base size
      let pdfWidth = 210; // mm
      let pdfHeight = 297; // mm

      // Adjust to match canvas aspect ratio
      const canvasAspectRatio = canvasWidth / canvasHeight;
      if (canvasAspectRatio > (pdfWidth / pdfHeight)) {
        // Canvas is wider than A4 ratio
        pdfHeight = pdfWidth / canvasAspectRatio;
      } else {
        // Canvas is taller than A4 ratio
        pdfWidth = pdfHeight * canvasAspectRatio;
      }

      // Create PDF with dynamic orientation
      const pdf = new jsPDF({
        orientation: canvasWidth > canvasHeight ? 'landscape' : 'portrait',
        unit: 'mm',
        format: [pdfWidth, pdfHeight]
      });

      // Convert canvas to high-quality image
      const imgData = canvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 2 // 2x resolution for better quality
      });

      // Add image to PDF covering full page
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

      // Generate filename with timestamp
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
      pdf.save(`greeting-card-${timestamp}.pdf`);

      // Success message (optional - you can add a toast notification here)
      console.log('PDF exported successfully');

    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
      setExportingFormat(null);
      setIsExportDropdownOpen(false);
    }
  };

  const exportAsImage = async () => {
    if (!canvas) {
      console.error('Canvas not initialized');
      alert('Please wait for canvas to load');
      return;
    }

    setIsExporting(true);
    setExportingFormat('image');

    try {
      // Small delay for UI update
      await new Promise(resolve => setTimeout(resolve, 100));

      // Deselect all objects for clean export
      canvas.discardActiveObject();
      canvas.renderAll();

      // Create high-quality PNG export
      const dataURL = canvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 2 // 2x resolution for better quality
      });

      // Create download link
      const link = document.createElement('a');
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
      link.download = `greeting-card-${timestamp}.png`;
      link.href = dataURL;

      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Success message (optional - you can add a toast notification here)
      console.log('Image exported successfully');

    } catch (error) {
      console.error('Error exporting image:', error);
      alert('Failed to export image. Please try again.');
    } finally {
      setIsExporting(false);
      setExportingFormat(null);
      setIsExportDropdownOpen(false);
    }
  };

  return (
    <div className="w-full h-screen flex flex-col relative overflow-hidden">

      {/* DESKTOP HEADER - Hidden on mobile */}
      <div className="bg-white shadow-sm border-b hidden sm:block">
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
              onClick={handleTextButtonClick}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all ${textMenuState.isOpen
                ? 'text-teal-600'
                : 'text-gray-700 hover:bg-gray-50'
                }`}
            >
              <Type className="w-5 h-5" strokeWidth={2} />
              <span className="text-md font-medium">Text</span>
            </button>

            <button
              onClick={openStickerMenu}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all ${stickerMenuState.isOpen
                ? 'text-teal-700'
                : 'text-gray-700 hover:bg-gray-50'
                }`}
            >
              <Sticker className="w-6 h-6" strokeWidth={2} />
              <span className="text-md font-medium">Sticker</span>
            </button>


            {/* IMAGE BUTTON - Direct upload */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all ${selectedImage
                ? 'bg-cyan-50 text-cyan-700'
                : 'text-gray-700 hover:bg-gray-50'
                }`}
            >
              <Image className="w-6 h-6" strokeWidth={2} />
              <span className="text-md font-medium">Image</span>
            </button>


            {/* Hidden file input for image upload */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* Theme Color Button */}
            <button
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-gray-700 hover:bg-gray-50 transition-all"
            >
              <Palette className="w-6 h-6" strokeWidth={2} />
              <span className="text-md font-medium">Theme color</span>
            </button>


            <div className="flex flex-wrap gap-2 justify-center">
              {staticTemplates.map((template) => (
                <button
                  key={template.name}
                  className="px-4 py-2 text-teal-600 rounded transition-colors"
                  onClick={() => loadTemplate(template.name)}
                >
                  {template.name}
                </button>
              ))}
            </div>
          </div>

          {/* Add these buttons in desktop header before Export button */}
          <div className="flex items-center gap-2">
            <button
              onClick={undo}
              disabled={!canUndo}
              className={`p-2 rounded-lg transition-all ${canUndo
                ? 'text-gray-600 hover:bg-gray-100'
                : 'text-gray-300 cursor-not-allowed'
                }`}
              title="Undo (Ctrl+Z)"
            >
              <Undo2 className="w-6 h-6" strokeWidth={2} />
            </button>

            <button
              onClick={redo}
              disabled={!canRedo}
              className={`p-2 rounded-lg transition-all ${canRedo
                ? 'text-gray-600 hover:bg-gray-100'
                : 'text-gray-300 cursor-not-allowed'
                }`}
              title="Redo (Ctrl+Y)"
            >
              <Redo2 className="w-6 h-6" strokeWidth={2} />
            </button>

            {/* Add divider */}
            <div className="h-8 w-px bg-gray-200 mx-2"></div>

            {/* Add Save Draft Button */}
            <button
              onClick={() => console.log('Save draft')}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
            >
              <Save className="w-6 h-6" strokeWidth={2} />
              <span className="text-,d font-medium">Save draft</span>
            </button>
          </div>
          <div className="relative" ref={exportDropdownRef}>
            {/* Export Toggle Button */}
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
                    className={`w-4 h-4 transition-transform duration-200 ${isExportDropdownOpen ? 'rotate-90' : ''
                      }`}
                  />
                </>
              )}
            </button>

            {/* Dropdown Menu */}
            {isExportDropdownOpen && !isExporting && (
              <div
                className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50"
                style={{
                  animation: 'slideDown 0.2s ease-out forwards'
                }}
              >
                {/* PDF Export Option */}
                <button
                  onClick={exportAsPDF}
                  disabled={isExporting}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="p-2 bg-red-50 rounded-lg group-hover:bg-red-100 transition-colors">
                    {exportingFormat === 'pdf' ? (
                      <div className="w-5 h-5 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <FileText className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">
                      {exportingFormat === 'pdf' ? 'Exporting PDF...' : 'Download PDF'}
                    </div>
                    <div className="text-xs text-gray-500">High-quality PDF document</div>
                  </div>
                </button>

                {/* Divider */}
                <div className="border-t border-gray-200"></div>

                {/* Image Export Option */}
                <button
                  onClick={exportAsImage}
                  disabled={isExporting}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="p-2 bg-green-50 rounded-lg group-hover:bg-green-100 transition-colors">
                    {exportingFormat === 'image' ? (
                      <div className="w-5 h-5 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Image className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">
                      {exportingFormat === 'image' ? 'Exporting Image...' : 'Download Image'}
                    </div>
                    <div className="text-xs text-gray-500">PNG image format</div>
                  </div>
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Header only visible on mobile */}
      <div className="sm:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-200 shadow-sm z-50">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left Section - Back, Undo, Redo */}
          <div className="flex items-center gap-1">
            {/* Back Button */}
            <button
              onClick={() => {
                // Add your navigation logic here
                console.log('Navigate back');
              }}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Go back"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" strokeWidth={2} />
            </button>
            {/* Undo Button */}
            <button
              onClick={undo}  // CHANGE from onClick={() => {...}} to just onClick={undo}
              disabled={!canUndo}
              className={`p-2 rounded-lg transition-colors ${canUndo
                ? 'hover:bg-gray-100 text-gray-700'
                : 'text-gray-300 cursor-not-allowed'
                }`}
              aria-label="Undo"
            >
              <Undo2 className="w-6 h-6" strokeWidth={2} />
            </button>
            {/* Redo Button */}
            <button
              onClick={redo}  // CHANGE from onClick={() => {...}} to just onClick={redo}
              disabled={!canRedo}
              className={`p-2 rounded-lg transition-colors ${canRedo
                ? 'hover:bg-gray-100 text-gray-700'
                : 'text-gray-300 cursor-not-allowed'
                }`}
              aria-label="Redo"
            >
              <Redo2 className="w-6 h-6s" strokeWidth={2} />
            </button>
          </div>

          {/* Right Section - Save Draft and Next */}
          <div className="flex items-center gap-2">
            {/* Save Draft Button */}
            {/* <button>
                Save draft
             </button> */}

            {/* Template Button */}
            <button
              onClick={() => loadTemplate('Static Template')}
              className="px-2.5 py-1.5 text-xs text-teal-700 rounded-full transition-colors font-medium"
            >
              Wedding
            </button>

            {/* Next Button */}
            {/* NEW: Export Dropdown Button */}
            <div className="relative">
              <button
                onClick={() => setIsExportDropdownOpen(!isExportDropdownOpen)}
                disabled={isExporting}
                className={`px-5 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-full text-base font-medium flex items-center gap-1"
     ${isExporting ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
              >
                {isExporting ? (
                  <>
                    <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Exporting...</span>
                  </>
                ) : (
                  <>
                    <span>Export</span>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform duration-200 ${isExportDropdownOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </>
                )}
              </button>

              {/* Mobile Export Dropdown Menu */}
              {isExportDropdownOpen && !isExporting && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
                  {/* PDF Export Option */}
                  <button
                    onClick={exportAsPDF}
                    disabled={isExporting}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="p-1.5 bg-red-50 rounded">
                      {exportingFormat === 'pdf' ? (
                        <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <FileText className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">
                        {exportingFormat === 'pdf' ? 'Exporting...' : 'Download PDF'}
                      </div>
                      <div className="text-xs text-gray-500">High quality</div>
                    </div>
                  </button>

                  {/* Divider */}
                  <div className="border-t border-gray-200"></div>

                  {/* Image Export Option */}
                  <button
                    onClick={exportAsImage}
                    disabled={isExporting}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="p-1.5 bg-green-50 rounded">
                      {exportingFormat === 'image' ? (
                        <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Image className="w-4 h-4 text-green-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">
                        {exportingFormat === 'image' ? 'Exporting...' : 'Download Image'}
                      </div>
                      <div className="text-xs text-gray-500">PNG format</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>


      {/* Expandable Text Sub-Menu */}
      {textMenuState.isOpen && (
        <>
          {/* backdrop close submenu */}
          {/* <div
            className="fixed inset-0 z-30"
            onClick={() => closeTextMenu('clicked_outside')}
          /> */}
          <div className="hidden sm:block bg-white border-t border-gray-200 animate-in slide-in-from-top duration-300">
            <div className="flex items-center justify-center py-2 px-4">
              <div className="flex items-center gap-3">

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
                  className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${textProperties.fontWeight === 'bold'
                    ? 'bg-teal-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  title="Bold"
                >
                  <span className="text-base text-md">B</span>
                </button>
                {/* Italic Button */}
                <button
                  onClick={() => updateTextProperty('fontStyle', textProperties.fontStyle === 'italic' ? 'normal' : 'italic')}
                  className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${textProperties.fontStyle === 'italic'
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

                  {/* Hidden native color input */}
                  <input
                    type="color"
                    id="native-color-picker"
                    value={textProperties.fill}
                    onChange={(e) => updateTextProperty('fill', e.target.value)}
                    className="sr-only"
                  />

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
                                className={`w-8 h-8 rounded-full hover:scale-110 transition-transform ${textProperties.fill === color ? 'ring-2 ring-offset-2 ring-teal-500' : ''
                                  }`}
                                style={{ backgroundColor: color }}
                              />
                            ))}
                            <label
                              htmlFor="native-color-picker"
                              className="w-8 h-8 rounded-full border-2 border-gray-300 bg-white flex items-center justify-center hover:bg-gray-50 cursor-pointer"
                            >
                              <span className="text-gray-400 text-lg">•••</span>
                            </label>
                            <input
                              type="color"
                              id="native-color-picker"
                              value={textProperties.fill}
                              onChange={(e) => updateTextProperty('fill', e.target.value)}
                              className="absolute opacity-0 w-0 h-0"
                            />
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
                                className={`w-8 h-8 rounded-full hover:scale-110 transition-transform ${color === '#ffffff' ? 'border-2 border-gray-300' : ''
                                  } ${textProperties.fill === color ? 'ring-2 ring-offset-2 ring-teal-500' : ''}`}
                                style={{ backgroundColor: color }}
                              />
                            ))}
                            {/* Rainbow gradient button - triggers native picker */}
                            <label
                              htmlFor="rainbow-color-picker"
                              className="w-8 h-8 rounded-full hover:scale-110 transition-transform cursor-pointer inline-block"
                              style={{
                                background: 'linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet)'
                              }}
                            />
                            <input
                              type="color"
                              id="rainbow-color-picker"
                              value={textProperties.fill}
                              onChange={(e) => updateTextProperty('fill', e.target.value)}
                              className="absolute opacity-0 w-0 h-0"
                            />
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
                                className={`w-8 h-8 rounded-full hover:scale-110 transition-transform ${textProperties.fill === color ? 'ring-2 ring-offset-2 ring-teal-500' : ''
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
                                className={`w-8 h-8 rounded-full hover:scale-110 transition-transform relative overflow-hidden ${textProperties.fill === color ? 'ring-2 ring-offset-2 ring-teal-500' : ''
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

                {/*Text Alignment Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown('alignment')}
                    className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${dropdownStates.alignment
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
                          className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${textProperties.textAlign === 'left'
                            ? 'bg-teal-500 text-white'
                            : 'text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                          <AlignLeft className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleTextAlignment('center')}
                          className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${textProperties.textAlign === 'center'
                            ? 'bg-teal-500 text-white'
                            : 'text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                          <AlignCenter className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleTextAlignment('right')}
                          className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${textProperties.textAlign === 'right'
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

                {/* NEW: Text Effects Dropdown (Underline, Strikethrough) */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown('textEffects')}
                    className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${dropdownStates.textEffects
                      ? 'bg-teal-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    title="Text Effects"
                  >
                    <span className="text-sm font-medium">AB</span>
                    {/* <ChevronDown className="w-3 h-3" />    */}
                  </button>

                  {/* Text Effects Dropdown Menu */}
                  {dropdownStates.textEffects && (
                    <>
                      {/* Backdrop to close */}
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => closeAllDropdowns()}
                      />

                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-2">
                        <div className="flex gap-1">
                          {/* Underline Button */}
                          <button
                            onClick={() => handleTextDecoration('underline')}
                            className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${textProperties.underline
                              ? 'bg-teal-500 text-white'
                              : 'text-gray-600 hover:bg-gray-100'
                              }`}
                            title="Underline"
                          >
                            <span className="text-sm font-medium underline">U</span>
                          </button>

                          {/* Strikethrough Button */}
                          <button
                            onClick={() => handleTextDecoration('linethrough')}
                            className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${textProperties.linethrough
                              ? 'bg-teal-500 text-white'
                              : 'text-gray-600 hover:bg-gray-100'
                              }`}
                            title="Strikethrough"
                          >
                            <span className="text-sm font-medium line-through">S</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* NEW: All Caps Toggle */}
                <button
                  onClick={toggleTextCase}
                  className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${textMenuState.selectedTextObject?.text === textMenuState.selectedTextObject?.text?.toUpperCase()
                    ? 'bg-teal-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  title="Toggle All Caps"
                >
                  <span className="text-sm font-medium">Aa</span>
                </button>

                {/*Line Height Button with Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown('lineHeight')}
                    className={`w-8 h-8 flex items-center justify-center rounded transition-colors ${dropdownStates.lineHeight
                      ? 'bg-teal-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    title="Line Height"
                  >
                    <AlignVerticalSpaceAround className="w-4 h-4" />
                  </button>

                  {/* Line Height Dropdown Menu */}
                  {dropdownStates.lineHeight && (
                    <>
                      {/* Backdrop to close */}
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => closeAllDropdowns()}
                      />

                      <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4 w-[280px]">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-gray-700">Line height</span>
                          <span className="text-sm text-gray-500">{(textProperties.lineHeight * 100).toFixed(0)}</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleLineHeightChange(-0.1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                          >
                            <span className="text-lg">−</span>
                          </button>

                          <div className="flex-1">
                            <input
                              type="range"
                              min="50"
                              max="300"
                              value={textProperties.lineHeight * 100}
                              onChange={(e) => handleLineHeightSlider(parseFloat(e.target.value) / 100)}
                              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-teal-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                            />
                          </div>

                          <button
                            onClick={() => handleLineHeightChange(0.1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                          >
                            <span className="text-lg">+</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* // NEW: Letter Spacing Button with Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown('letterSpacing')}
                    className={`w-8 h-8 flex items-center justify-center rounded transition-colors ${dropdownStates.letterSpacing
                        ? 'bg-teal-500 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                      }`}

                    title="Letter Spacing"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 20 20">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7-6v12" />
                    </svg>
                  </button>

                  {/* Letter Spacing Dropdown Menu */}
                  {dropdownStates.letterSpacing && (
                    <>
                      {/* Backdrop to close */}
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => closeAllDropdowns()}
                      />
                      <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4 w-[280px]">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-gray-700">Letter spacing</span>
                          <span className="text-sm text-gray-500">{textProperties.charSpacing}</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleLetterSpacingChange(-5)}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                          >
                            <span className="text-lg">−</span>
                          </button>

                          <div className="flex-1">
                            <input
                              type="range"
                              min="-50"
                              max="200"
                              value={textProperties.charSpacing}
                              onChange={(e) => handleLetterSpacingSlider(parseFloat(e.target.value))}
                              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-teal-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                            />
                          </div>

                          <button
                            onClick={() => handleLetterSpacingChange(5)}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                          >
                            <span className="text-lg">+</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* // NEW: Curved Text Button with Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown('curvedText')}
                    className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${dropdownStates.curvedText
                      ? 'bg-teal-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    title="Curved Text"
                  >
                    <span className="text-sm font-medium">Aa</span>
                  </button>

                  {/* Curved Text Dropdown Menu */}
                  {dropdownStates.curvedText && (
                    <>
                      {/* Backdrop to close */}
                      <div className='fixed inset-0 z-40' onClick={() => closeAllDropdowns()} />
                      <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4 w-[280px]">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-gray-700">Curved text</span>
                        </div>

                        {/* Curve Intensity Slider */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => createCurvedTextPath(currentCurvature - 0.5)}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                          >
                            <span className="text-lg">−</span>
                          </button>

                          <div className="flex-1">
                            <input
                              type="range"
                              min="-5"
                              max="5"
                              step="0.1"
                              value={currentCurvature}
                              onChange={(e) => createCurvedTextPath(parseFloat(e.target.value))}
                              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-teal-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                            />
                          </div>

                          <button
                            onClick={() => createCurvedTextPath(currentCurvature + 0.5)}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                          >
                            <span className="text-lg">+</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <CommonObjectActions
                  onDuplicate={duplicateSelectedObject}
                  onDelete={deleteSelectedObject}
                />
              </div>
            </div>
          </div>
        </>
      )}
      {/* NEW: Sticker Sidebar Modal */}
      {stickerMenuState.isOpen && (
        <>
          {/* Overlay for closing */}
          <div
            className="hidden sm:block fixed inset-0 z-40"
            onClick={() => closeStickerMenu('overlay_click')}
          />
          {/* Sidebar Panel */}
          <div className="hidden sm:block fixed left-0 top-[66px] h-[calc(100vh-66px)] w-72 bg-white shadow-xl z-50">
            {/* Header */}
            <div className="flex flex-col h-full">
              {/* Search Bar */}
              <div className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search stickers"
                    value={stickerMenuState.searchQuery}
                    onChange={(e) => searchStickers(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-300"
                  />
                </div>
              </div>

              {/* Categories Dropdown */}
              <div className="px-4 pb-4">
                <div className="relative">
                  <select
                    value={stickerMenuState.selectedCategory}
                    onChange={(e) => selectStickerCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-300"
                  >
                    {stickerCategories.map((category) => (
                      <option key={category.id} value={category.name}>
                        {category.icon} {category.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Stickers Grid */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="">

                  {/* Loading State */}
                  {isLoadingSticker && (
                    <div className="flex items-center justify-center py-8">
                      <div className="flex items-center space-x-2 text-teal-600">
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-teal-600 border-t-transparent"></div>
                        <span className="text-sm">Adding sticker...</span>
                      </div>
                    </div>
                  )}

                  {/* Stickers Grid - Simplified version */}
                  <div className="grid grid-cols-3 gap-3">
                    {getFilteredStickers().map((sticker) => (
                      <button
                        key={sticker.id}
                        onClick={() => loadStickerImage(sticker)}
                        disabled={isLoadingSticker}
                        className="group relative w-full aspect-square bg-white rounded-lg p-2 hover:bg-gray-50 transition-all disabled:opacity-50"
                        title={sticker.name}
                      >
                        {/* Simple image display */}
                        <div className="w-full h-full p-2">
                          <img
                            src={sticker.url}
                            alt={sticker.name}
                            className="w-full h-full object-contain"
                            style={{ maxWidth: '100%', maxHeight: '100%' }}
                          />
                        </div>

                        {/* Add to canvas indicator on hover */}
                        <div className="absolute inset-0 bg-teal-500 bg-opacity-0 hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
                          <div className="bg-white rounded-full p-1">
                            <span className="text-teal-600 text-sm font-bold">+</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* IMAGE PROPERTIES SUB-MENU - Shows when image is selected */}
      {selectedImage && (
        <div className="hidden sm:block border-t bg-white px-6 py-3 animate-in slide-in-from-top duration-300 shadow-sm">
          <div className="flex items-center justify-center">
            {/* Flip Button */}
            <FlipButton
              isFlipped={selectedImage?.flipX || false}
              onFlip={flipSelectedObject}
              theme="purple"
            />

            <CommonObjectActions
              onDuplicate={duplicateSelectedObject}
              onDelete={deleteSelectedObject}
            />
            {/* Close button */}
            <button
              onClick={() => {
                setSelectedImage(null);
                canvas?.discardActiveObject();
                canvas?.renderAll();
              }}
              className="px-3 py-2 text-gray-400 hover:text-gray-600"
            >
            </button>
          </div>
        </div>
      )}

      {/* STICKER PROPERTIES SUB-MENU - Shows when sticker is selected */}
      {selectedSticker && (
        <div className="hidden sm:block border-t bg-white px-6 py-3 animate-in slide-in-from-top duration-300 shadow-sm">
          <div className="flex items-center justify-center gap-3">

            {/* Color button - NO LABEL */}
            <button
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setColorPickerState({
                  isOpen: true,
                  position: { x: rect.left, y: rect.bottom + 5 },
                  currentColor: '#000000',
                  target: 'sticker'
                });
              }}
              className="p-2.5 rounded-lg hover:bg-gray-100 transition-colors"
              title="Sticker Tint"
            >
              <div className="w-5 h-5 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"></div>
            </button>

            {/* Flip Button */}
            <FlipButton
              isFlipped={selectedImage?.flipX || false}
              onFlip={flipSelectedObject}
              theme="purple"
            />

            {/* Common Actions for Delete and Duplicate */}
            <CommonObjectActions
              onDuplicate={duplicateSelectedObject}
              onDelete={deleteSelectedObject}
            />

          </div>
        </div>
      )}
      {/* Canvas Container */}
      <div
        ref={canvasContainerRef}
        className="flex-1 flex items-center justify-center overflow-hidden bg-gray-100"
        style={{
          // Remove any fixed heights - let it be flexible
          // paddingTop: '40px',
          // paddingBottom: '80px',
          minHeight: '0',
          overflow: 'hidden'
        }}
      >
        {/* Canvas Wrapper with Scale */}
        <div
          className="relative"
          style={{
            transform: `scale(${canvasScale})`,
            transformOrigin: 'center',
            // margin: 'auto',
            // No transition for immediate response
          }}
        >
          {/* Canvas Shadow Box */}
          <div className="bg-white border-2">
            {/* The actual Fabric.js Canvas */}
            <canvas id="greetingCanvas" />
          </div>
        </div>
      </div>

      {/* Add this at the very end, before the closing div */}
      <ColorPicker
        isOpen={colorPickerState.isOpen}
        currentColor={colorPickerState.currentColor}
        position={colorPickerState.position}
        onColorChange={handleColorPickerChange}
        onClose={() => setColorPickerState(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomMenuCompact
        textMenuState={textMenuState}
        textProperties={textProperties}
        handleTextButtonClick={handleTextButtonClick}
        updateTextProperty={updateTextProperty}
        deleteSelectedObject={deleteSelectedObject}
        duplicateSelectedObject={duplicateSelectedObject}
        openStickerMenu={openStickerMenu}
        stickerMenuState={stickerMenuState}
        selectedSticker={selectedSticker}
        fileInputRef={fileInputRef}
        selectedImage={selectedImage}
        flipSelectedObject={flipSelectedObject}
        canvas={canvas}
        toggleDropdown={toggleDropdown}
        dropdownStates={dropdownStates}
        handleTextAlignment={handleTextAlignment}
        handleTextDecoration={handleTextDecoration}
        toggleTextCase={toggleTextCase}
        closeAllDropdowns={closeAllDropdowns}
      />

      {/* Mobile Sticker Panel - Bottom Sheet */}
      <MobileStickerPanel
        isOpen={stickerMenuState.isOpen}
        onClose={() => closeStickerMenu('close')}
        selectedCategory={stickerMenuState.selectedCategory}
        onSelectCategory={selectStickerCategory}
        searchQuery={stickerMenuState.searchQuery}
        onSearchChange={searchStickers}
        getFilteredStickers={getFilteredStickers}
        loadStickerImage={loadStickerImage}
        isLoadingSticker={isLoadingSticker}
        stickerCategories={stickerCategories}
      />
    </div>
  );
};
export default Editor;