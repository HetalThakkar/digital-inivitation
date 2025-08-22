'use client';
import { useCallback, useState } from 'react';
import type { Canvas } from 'fabric';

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
  charSpacing: number;
  path: string | null;
  pathSide: 'left' | 'right';
  pathStartOffset: number;
}

interface DropdownStates {
  alignment: boolean;
  textEffects: boolean;
  lineHeight: boolean;
  letterSpacing: boolean;
  curvedText: boolean;
}

export const useTextMenu = (canvas: Canvas | null) => {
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

    const currentValue = (textMenuState.selectedTextObject as any).get(decorationType) || false;
    const newValue = !currentValue;

    console.log(`Toggling ${decorationType}: ${currentValue} → ${newValue}`);

    (textMenuState.selectedTextObject as any).set({ [decorationType]: newValue });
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
    if (textMenuState.selectedTextObject.type === 'textbox') {
      (textMenuState.selectedTextObject as fabric.Textbox).set({ text: newText });
    } else {
      (textMenuState.selectedTextObject as fabric.IText).set({ text: newText });
    }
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