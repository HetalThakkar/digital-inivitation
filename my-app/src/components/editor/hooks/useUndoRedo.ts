'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Canvas } from 'fabric';

interface HistoryState {
  json: string;
  timestamp: number;
  description?: string;
}

interface UndoRedoConfig {
  maxHistorySize: number;
  debounceDelay: number;
  compressStates: boolean;
  preserveProperties: string[];
}

export const useUndoRedo = (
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