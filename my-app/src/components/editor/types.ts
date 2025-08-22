import type { Canvas } from 'fabric';
import * as fabric from 'fabric';

export interface TextMenuState {
  isOpen: boolean;
  selectedTextObject: fabric.Textbox | fabric.IText | null;
  triggeredBy: 'button' | 'selection' | 'none';
}

export interface TextProperties {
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

export interface DropdownStates {
  alignment: boolean;
  textEffects: boolean;
  lineHeight: boolean;
  letterSpacing: boolean; //Letter spacing dropdown
  curvedText: boolean; // Curved text dropdown
}

export interface StickerMenuState {
  isOpen: boolean;
  selectedCategory: string;
  searchQuery: string;
}

export interface StickerItem {
  id: string;
  name: string;
  url: string;
  category: string;
  tags: string[];
  width?: number;
  height?: number;
}

export interface StickerCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface ColorPickerProps {
  isOpen: boolean;
  currentColor: string;
  position: { x: number; y: number };
  onColorChange: (color: string) => void;
  onClose: () => void;
}

export interface HistoryState {
  canvasJSON: string;
  backgroundImage?: string;
  backgroundColor: string;
}

export interface UndoRedoConfig {
  maxHistorySize?: number;
  debounceDelay?: number;
  preserveProperties?: string[];
}

export interface MobileBottomMenuProps {
  canvas: fabric.Canvas | null;
  activePanel: 'menu' | 'text' | 'image' | 'sticker' | null;
  onPanelChange: (panel: 'menu' | 'text' | 'image' | 'sticker' | null) => void;
  textMenuState: TextMenuState;
  openTextMenu: () => void;
  stickerMenuState: StickerMenuState;
  setStickerMenuState: (state: StickerMenuState) => void;
  fileInputRef: React.RefObject<HTMLInputElement>;
  handleImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  isUploadingImage: boolean;
  selectedImage: fabric.FabricImage | null;
  selectedSticker: fabric.FabricImage | null;
  deleteSelectedObject: () => void;
  mockStickers: StickerItem[];
  stickerCategories: StickerCategory[];
  handleStickerClick: (sticker: StickerItem) => void;
  isLoadingSticker: boolean;
}

export const CANVAS_CONFIG = {
  width: 480,
  height: 640,
  preserveObjectStacking: true,
  renderOnAddRemove: true,
  interactive: true,
  selection: true,
  skipTargetFind: false,
  backgroundVpt: false,
  allowTouchScrolling: false,
} as const;

export const theme = {
  // Define color palettes and themes
  neonColors: [
    '#ff0080', '#8000ff', '#0080ff', '#00ff80',
    '#ff8000', '#ff0000', '#ffff00', '#ff00ff'
  ],
  pastelColors: [
    '#ffb3ba', '#ffdfba', '#ffffba', '#baffc9',
    '#bae1ff', '#d4baff', '#e6baff', '#ffc9de'
  ],
  earthTones: [
    '#8b4513', '#a0522d', '#daa520', '#cd853f',
    '#d2691e', '#bc8f8f', '#f4a460', '#deb887'
  ],
  monochrome: [
    '#000000', '#2c2c2c', '#545454', '#7c7c7c',
    '#a4a4a4', '#cccccc', '#e0e0e0', '#ffffff'
  ]
};