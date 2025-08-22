'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as fabric from 'fabric';
import { jsPDF } from 'jspdf';
import { useRouter } from 'next/navigation';
import FabricEditor from './FabricEditor';
import EditorHeader from './EditorHeader';
import MobileToolbar from './MobileToolbar';
import TextToolbar from './TextToolbar';
import ObjectPropertiesToolbar from './ObjectPropertiesToolbar';
import ColorPicker from './ColorPicker';
import StickerPanel from './StickerPanel';
import { useUndoRedo } from './hooks/useUndoRedo';
import { useTextMenu } from './hooks/useTextMenu';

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

interface StickerMenuState {
  isOpen: boolean;
  selectedCategory: string;
  searchQuery: string;
}

interface EditorLayoutProps {
  initialTemplate?: any;
}

const EditorLayout: React.FC<EditorLayoutProps> = ({ initialTemplate }) => {
  const router = useRouter();
  
  // Only log once to avoid spam
  const loggedRef = useRef(false);
  if (!loggedRef.current) {
    console.log('EditorLayout received initialTemplate:', initialTemplate);
    loggedRef.current = true;
  }
  
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [selectedImage, setSelectedImage] = useState<fabric.Image | null>(null);
  const [selectedSticker, setSelectedSticker] = useState<fabric.Image | null>(null);
  const [isExportDropdownOpen, setIsExportDropdownOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportingFormat, setExportingFormat] = useState<'pdf' | 'image' | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false);
  const [colorPickerState, setColorPickerState] = useState({
    isOpen: false,
    position: { x: 0, y: 0 },
    currentColor: '#000000',
    target: 'text' as 'text' | 'sticker'
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const exportDropdownRef = useRef<HTMLDivElement>(null);

  // Use the custom hooks
  const undoRedoHook = useUndoRedo(canvas);
  const textMenuHook = useTextMenu(canvas);

  // Sticker state
  const [stickerMenuState, setStickerMenuState] = useState<StickerMenuState>({
    isOpen: false,
    selectedCategory: 'All',
    searchQuery: ''
  });

  // Mobile state
  const [mobileActivePanel, setMobileActivePanel] = useState<'menu' | 'text' | 'sticker' | 'image' | 'theme'>('menu');
  const [isLoadingSticker, setIsLoadingSticker] = useState(false);

  // Update canvas reference in hooks when canvas changes
  useEffect(() => {
    if (canvas) {
      console.log('Canvas set in EditorLayout, updating hooks');
    }
  }, [canvas]);

  // Handle outside clicks to close submenus
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      
      // Close export dropdown if clicking outside
      if (isExportDropdownOpen && exportDropdownRef.current && !exportDropdownRef.current.contains(target)) {
        setIsExportDropdownOpen(false);
      }
      
      // Close color picker if clicking outside
      if (isColorPickerOpen && !target.closest('.color-picker-container')) {
        setIsColorPickerOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isExportDropdownOpen, isColorPickerOpen]);

  // Check if object is a text object
  const isTextObject = useCallback((obj: fabric.Object): obj is fabric.Textbox | fabric.IText => {
    return obj && (obj.type === 'textbox' || obj.type === 'i-text');
  }, []);

  // Handle opening text menu
  const handleOpenTextMenu = useCallback((textObject: fabric.Textbox | fabric.IText | null, triggeredBy: 'button' | 'selection' = 'button') => {
    if (textObject) {
      textMenuHook.openTextMenu(textObject as any, triggeredBy);
    }
  }, [textMenuHook]);

  // Handle object selection
  const handleObjectSelection = useCallback((selectedObjects: fabric.Object[]) => {
    console.log('Handling object selection:', selectedObjects);
    
    if (selectedObjects.length === 1) {
      const selectedObject = selectedObjects[0];
      
      // Clear all previous selections first
      setSelectedImage(null);
      setSelectedSticker(null);
      textMenuHook.closeTextMenu('object_selection');
      
      // Check if it's a text object
      if (isTextObject(selectedObject)) {
        handleOpenTextMenu(selectedObject, 'selection');
        setMobileActivePanel('text');
      } else if (selectedObject.type === 'image') {
        const customType = selectedObject.get('customType');
        if (customType === 'sticker') {
          setSelectedSticker(selectedObject as fabric.Image);
          setMobileActivePanel('sticker');
        } else {
          setSelectedImage(selectedObject as fabric.Image);
          setMobileActivePanel('image');
        }
      }
    } else {
      // Clear all selections when no object is selected
      setSelectedImage(null);
      setSelectedSticker(null);
      textMenuHook.closeTextMenu('no_selection');
      setMobileActivePanel('menu');
    }
  }, [isTextObject, handleOpenTextMenu, textMenuHook]);

  // Handle text button click
  const handleTextButtonClick = useCallback(() => {
    if (textMenuHook.textMenuState.isOpen) {
      textMenuHook.closeTextMenu('button_click');
    } else {
      // Add text to canvas
      if (canvas) {
        const textbox = new fabric.Textbox('Double click to edit', {
          left: 100,
          top: 100,
          fontSize: 24,
          fontFamily: 'Arial',
          fill: '#000000',
          selectable: true,
          editable: true
        });
        
        canvas.add(textbox);
        canvas.setActiveObject(textbox);
        canvas.renderAll();
        
        // Open text menu
        handleOpenTextMenu(textbox, 'button');
      }
    }
  }, [canvas, textMenuHook, handleOpenTextMenu]);

  // Handle canvas ready
  const handleCanvasReady = useCallback((canvasInstance: fabric.Canvas) => {
    console.log('Canvas ready in EditorLayout');
    setCanvas(canvasInstance);
    
    // Set up event listeners
    canvasInstance.on('selection:created', (e) => {
      handleObjectSelection(e.selected || []);
    });
    
    canvasInstance.on('selection:updated', (e) => {
      handleObjectSelection(e.selected || []);
    });
    
    canvasInstance.on('selection:cleared', () => {
      setSelectedImage(null);
      setSelectedSticker(null);
      textMenuHook.closeTextMenu('selection_cleared');
      setMobileActivePanel('menu');
    });
  }, [handleObjectSelection, textMenuHook]);

  // Handle back navigation
  const handleBackNavigation = useCallback(() => {
    router.back();
  }, [router]);

  // Handle sticker menu
  const openStickerMenu = useCallback(() => {
    setStickerMenuState(prev => ({ ...prev, isOpen: !prev.isOpen }));
  }, []);

  // Handle image upload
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

    setIsUploadingImage(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataURL = e.target?.result as string;

      console.log('Uploading image:', file.name);

      fabric.Image.fromURL(dataURL)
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
          setMobileActivePanel('image');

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

  // Export functions
  const exportAsPDF = useCallback(async () => {
    if (!canvas) return;
    
    setIsExporting(true);
    setExportingFormat('pdf');
    
    try {
      const dataURL = canvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 1
      });
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height! * imgWidth) / canvas.width!;
      let heightLeft = imgHeight;
      
      let position = 0;
      
      pdf.addImage(dataURL, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(dataURL, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save('greeting-card.pdf');
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
      setExportingFormat(null);
      setIsExportDropdownOpen(false);
    }
  }, [canvas]);

  const exportAsImage = useCallback(async () => {
    if (!canvas) return;
    
    setIsExporting(true);
    setExportingFormat('image');
    
    try {
      const dataURL = canvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 1
      });
      
      const link = document.createElement('a');
      link.download = 'greeting-card.png';
      link.href = dataURL;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error exporting image:', error);
      alert('Failed to export image. Please try again.');
    } finally {
      setIsExporting(false);
      setExportingFormat(null);
      setIsExportDropdownOpen(false);
    }
  }, [canvas]);

  // Text properties
  const handleFontSizeChange = useCallback((delta: number) => {
    if (!canvas) return;
    const activeObject = canvas.getActiveObject();
    if (!activeObject || activeObject.type !== 'textbox' && activeObject.type !== 'i-text') return;

    const textObject = activeObject as fabric.Textbox | fabric.IText;
    const currentFontSize = textObject.fontSize || 24;
    const newFontSize = Math.max(10, currentFontSize + delta);
    textObject.set('fontSize', newFontSize);
    canvas.renderAll();
  }, [canvas]);

  const handleTextAlignment = useCallback((align: 'left' | 'center' | 'right') => {
    if (!canvas) return;
    const activeObject = canvas.getActiveObject();
    if (!activeObject || activeObject.type !== 'textbox' && activeObject.type !== 'i-text') return;

    const textObject = activeObject as fabric.Textbox | fabric.IText;
    textObject.set('textAlign', align);
    canvas.renderAll();
  }, [canvas]);

  const handleTextColorChange = useCallback((color: string) => {
    if (!canvas) return;
    const activeObject = canvas.getActiveObject();
    if (!activeObject || activeObject.type !== 'textbox' && activeObject.type !== 'i-text') return;

    const textObject = activeObject as fabric.Textbox | fabric.IText;
    textObject.set('fill', color);
    canvas.renderAll();
  }, [canvas]);

  // Object manipulation functions
  const flipSelectedObject = useCallback(() => {
    if (!canvas) return;
    const activeObject = canvas.getActiveObject();
    if (!activeObject || activeObject.type !== 'image') return;

    const imageObject = activeObject as fabric.Image;
    const currentFlipX = imageObject.flipX || false;
    imageObject.set('flipX', !currentFlipX);
    canvas.renderAll();
  }, [canvas]);

  const duplicateSelectedObject = useCallback(() => {
    if (!canvas) return;
    const activeObject = canvas.getActiveObject();
    if (!activeObject) return;

    activeObject.clone((cloned: fabric.Object) => {
      cloned.set({
        left: (activeObject.left || 0) + 20,
        top: (activeObject.top || 0) + 20
      });
      canvas.add(cloned);
      canvas.setActiveObject(cloned);
      canvas.renderAll();
    });
  }, [canvas]);

  const deleteSelectedObject = useCallback(() => {
    if (!canvas) return;
    const activeObject = canvas.getActiveObject();
    if (!activeObject) return;

    canvas.remove(activeObject);
    canvas.renderAll();
    setSelectedImage(null);
    setSelectedSticker(null);
    setMobileActivePanel('menu');
  }, [canvas]);

  // Sticker functions
  const searchStickers = useCallback((query: string) => {
    setStickerMenuState(prev => ({ ...prev, searchQuery: query }));
  }, []);

  const selectStickerCategory = useCallback((category: string) => {
    setStickerMenuState(prev => ({ ...prev, selectedCategory: category }));
  }, []);

  const loadStickerImage = useCallback(async (sticker: StickerItem) => {
    if (!canvas) return;
    setIsLoadingSticker(true);

    try {
      console.log('Loading sticker:', sticker.name, 'from URL:', sticker.url);

      fabric.Image.fromURL(sticker.url, { crossOrigin: 'anonymous' })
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

          // Set custom type as 'sticker'
          img.set('customType', 'sticker');
          img.set('stickerId', sticker.id);
          img.set('stickerName', sticker.name);

          canvas.add(img);
          canvas.setActiveObject(img);
          canvas.renderAll();

          // Set as selected sticker to show submenu
          setSelectedSticker(img);
          setMobileActivePanel('sticker');

          console.log('Sticker added successfully:', sticker.name);
        })
        .catch((error) => {
          console.error('Error loading sticker image:', error);
          alert('Failed to load sticker. Please try again.');
          setIsLoadingSticker(false);
        })
        .finally(() => {
          setIsLoadingSticker(false);
        });
    } catch (error) {
      console.error('Error in loadStickerImage:', error);
      setIsLoadingSticker(false);
    }
  }, [canvas]);

  // Mock data for stickers from old code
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

  const getFilteredStickers = useCallback(() => {
    return mockStickers.filter(sticker => {
      const matchesCategory = stickerMenuState.selectedCategory === 'All' || 
                             sticker.category === stickerMenuState.selectedCategory;
      const matchesSearch = sticker.name.toLowerCase().includes(stickerMenuState.searchQuery.toLowerCase()) ||
                           sticker.tags.some(tag => tag.toLowerCase().includes(stickerMenuState.searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [stickerMenuState.selectedCategory, stickerMenuState.searchQuery]);

  // Mobile back to menu
  const backToMenu = useCallback(() => {
    setMobileActivePanel('menu');
    if (canvas) {
      canvas.discardActiveObject();
      canvas.renderAll();
    }
  }, [canvas]);

  return (
    <div className="w-full h-screen flex flex-col relative overflow-hidden">
      {/* Desktop Header */}
      <div className="hidden sm:block">
        <EditorHeader
          variant="desktop"
          onTextClick={handleTextButtonClick}
          onStickerClick={openStickerMenu}
          onImageClick={() => fileInputRef.current?.click()}
          onThemeClick={() => setMobileActivePanel('theme')}
          onUndo={undoRedoHook.undo}
          onRedo={undoRedoHook.redo}
          onSave={() => {}}
          onExport={() => {}}
          canUndo={undoRedoHook.canUndo}
          canRedo={undoRedoHook.canRedo}
          isTextMenuOpen={textMenuHook.textMenuState.isOpen}
          isStickerMenuOpen={stickerMenuState.isOpen}
          hasSelectedImage={!!selectedImage}
          isExporting={isExporting}
          isExportDropdownOpen={isExportDropdownOpen}
          onExportDropdownToggle={() => setIsExportDropdownOpen(!isExportDropdownOpen)}
          onExportPDF={exportAsPDF}
          onExportImage={exportAsImage}
        />
      </div>

      {/* Mobile Header */}
      <div className="sm:hidden">
        <EditorHeader
          variant="mobile"
          onTextClick={handleTextButtonClick}
          onStickerClick={openStickerMenu}
          onImageClick={() => fileInputRef.current?.click()}
          onThemeClick={() => setMobileActivePanel('theme')}
          onUndo={undoRedoHook.undo}
          onRedo={undoRedoHook.redo}
          onSave={() => {}}
          onExport={() => {}}
          onBack={handleBackNavigation}
          canUndo={undoRedoHook.canUndo}
          canRedo={undoRedoHook.canRedo}
          isTextMenuOpen={textMenuHook.textMenuState.isOpen}
          isStickerMenuOpen={stickerMenuState.isOpen}
          hasSelectedImage={!!selectedImage}
          isExporting={isExporting}
          isExportDropdownOpen={isExportDropdownOpen}
          onExportDropdownToggle={() => setIsExportDropdownOpen(!isExportDropdownOpen)}
          onExportPDF={exportAsPDF}
          onExportImage={exportAsImage}
        />
      </div>

      {/* Text Toolbar - Desktop (Below Header) - Only show when text is selected */}
      {textMenuHook.textMenuState.isOpen && (
        <>
          {/* Backdrop to close text toolbar */}
          <div
            className="hidden sm:block fixed inset-0 z-30"
            onClick={() => textMenuHook.closeTextMenu('clicked_outside')}
          />
          <div className="hidden sm:block bg-white border-t border-gray-200 animate-in slide-in-from-top duration-300 relative z-40">
            <TextToolbar
              textProperties={textMenuHook.textProperties}
              onFontFamilyChange={(fontFamily) => textMenuHook.updateTextProperty('fontFamily', fontFamily)}
              onFontSizeChange={handleFontSizeChange}
              onFontWeightToggle={() => textMenuHook.updateTextProperty('fontWeight', textMenuHook.textProperties.fontWeight === 'bold' ? 'normal' : 'bold')}
              onFontStyleToggle={() => textMenuHook.updateTextProperty('fontStyle', textMenuHook.textProperties.fontStyle === 'italic' ? 'normal' : 'italic')}
              onColorChange={handleTextColorChange}
              onAlignmentChange={handleTextAlignment}
              onColorPickerToggle={() => setIsColorPickerOpen(true)}
            />
          </div>
        </>
      )}

      {/* Image Properties Toolbar - Desktop (Below Header) - Only show when image is selected */}
      {selectedImage && (
        <div className="hidden sm:block">
          <ObjectPropertiesToolbar
            type="image"
            onFlip={flipSelectedObject}
            onDuplicate={duplicateSelectedObject}
            onDelete={deleteSelectedObject}
            onClose={() => {
              setSelectedImage(null);
              canvas?.discardActiveObject();
              canvas?.renderAll();
            }}
          />
        </div>
      )}

      {/* Sticker Properties Toolbar - Desktop (Below Header) - Only show when sticker is selected */}
      {selectedSticker && (
        <div className="hidden sm:block">
          <ObjectPropertiesToolbar
            type="sticker"
            onFlip={flipSelectedObject}
            onDuplicate={duplicateSelectedObject}
            onDelete={deleteSelectedObject}
            onClose={() => {
              setSelectedSticker(null);
              canvas?.discardActiveObject();
              canvas?.renderAll();
            }}
            onColorPickerToggle={() => {
              setColorPickerState({
                isOpen: true,
                position: { x: 0, y: 0 },
                currentColor: '#000000',
                target: 'sticker'
              });
            }}
          />
        </div>
      )}

      {/* Main Editor */}
      <FabricEditor initialTemplate={initialTemplate} onCanvasReady={handleCanvasReady} />

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />

      {/* Mobile Bottom Menu */}
      <MobileToolbar
        onTextClick={handleTextButtonClick}
        onStickerClick={openStickerMenu}
        onImageClick={() => fileInputRef.current?.click()}
        onThemeClick={() => setMobileActivePanel('theme')}
        isTextMenuOpen={textMenuHook.textMenuState.isOpen}
        isStickerMenuOpen={stickerMenuState.isOpen}
        hasSelectedImage={!!selectedImage}
        activePanel={mobileActivePanel}
        onBackToMenu={backToMenu}
        textProperties={textMenuHook.textProperties}
        onFontSizeChange={handleFontSizeChange}
        onTextColorChange={handleTextColorChange}
        onTextAlignment={handleTextAlignment}
        onFlipObject={flipSelectedObject}
        onDuplicateObject={duplicateSelectedObject}
        onDeleteObject={deleteSelectedObject}
        canvas={canvas}
      />

      {/* Sticker Panel */}
      <StickerPanel
        isOpen={stickerMenuState.isOpen}
        searchQuery={stickerMenuState.searchQuery}
        selectedCategory={stickerMenuState.selectedCategory}
        categories={stickerCategories}
        stickers={getFilteredStickers()}
        onSearchChange={searchStickers}
        onCategoryChange={selectStickerCategory}
        onStickerSelect={loadStickerImage}
        isLoading={isLoadingSticker}
        onClose={() => setStickerMenuState(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Color Picker */}
      <ColorPicker
        isOpen={isColorPickerOpen}
        onClose={() => setIsColorPickerOpen(false)}
        onColorSelect={handleTextColorChange}
        currentColor={textMenuHook.textProperties.fill}
        title="Select Text Color"
      />
    </div>
  );
};

export default EditorLayout;