// Main components
export { default as EditorLayout } from './EditorLayout';
export { default as FabricEditor } from './FabricEditor';

// Core components
export { CanvasContainer } from './core/CanvasContainer';
export { DesktopToolbar } from './core/DesktopToolbar';
export { ColorPicker } from './core/ColorPicker';
export { CommonObjectActions, FlipButton } from './core/CommonActions';

// Panel components
export { TextPanel } from './panels/TextPanel';
export { StickerPanel } from './panels/StickerPanel';
export { MobileBottomMenu } from './panels/MobileBottomMenu';

// Hooks
export { useTextMenu } from './hooks/useTextMenu';
export { useUndoRedo } from './hooks/useUndoRedo';

// Utils
export { fabricHelpers, exportHelpers } from './utils/fabricHelpers';

// Types
export type {
  TextMenuState,
  TextProperties,
  DropdownStates,
  StickerMenuState,
  StickerItem,
  StickerCategory,
  ColorPickerProps,
  UndoRedoConfig,
  MobileBottomMenuProps
} from './types';