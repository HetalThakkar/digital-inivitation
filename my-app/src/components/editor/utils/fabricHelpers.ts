'use client';
import * as fabric from 'fabric';
import { jsPDF } from 'jspdf';
import { CANVAS_CONFIG } from '../types';

export const fabricHelpers = {
  // Add text to canvas
  addText: (canvas: fabric.Canvas, text: string = 'Your text here') => {
    const textObj = new fabric.Textbox(text, {
      left: canvas.width! / 2,
      top: canvas.height! / 2,
      fontSize: 24,
      fill: '#000000',
      fontFamily: 'Arial',
      textAlign: 'center',
      originX: 'center',
      originY: 'center',
      width: 200,
    });

    canvas.add(textObj);
    canvas.setActiveObject(textObj);
    canvas.requestRenderAll();
    return textObj;
  },

  // Add image to canvas
  addImage: async (canvas: fabric.Canvas, file: File): Promise<fabric.FabricImage | null> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataURL = e.target?.result as string;
        
        try {
          const img = await fabric.FabricImage.fromURL(dataURL);
          
          // Calculate scaling to fit within canvas
          const maxWidth = canvas.width! * 0.5;
          const maxHeight = canvas.height! * 0.5;
          
          const scaleX = maxWidth / img.width!;
          const scaleY = maxHeight / img.height!;
          const scale = Math.min(scaleX, scaleY, 1);
          
          img.set({
            left: canvas.width! / 2,
            top: canvas.height! / 2,
            originX: 'center',
            originY: 'center',
            scaleX: scale,
            scaleY: scale,
            selectable: true,
            evented: true,
          });

          canvas.add(img);
          canvas.setActiveObject(img);
          canvas.requestRenderAll();
          resolve(img);
        } catch (error) {
          console.error('Error loading image:', error);
          resolve(null);
        }
      };
      reader.readAsDataURL(file);
    });
  },

  // Add sticker to canvas
  addSticker: async (canvas: fabric.Canvas, stickerUrl: string, options: { width?: number; height?: number } = {}): Promise<fabric.FabricImage | null> => {
    try {
      const img = await fabric.FabricImage.fromURL(stickerUrl);
      
      const targetSize = 120;
      const scale = targetSize / Math.max(img.width!, img.height!);
      
      img.set({
        left: canvas.width! / 2,
        top: canvas.height! / 2,
        originX: 'center',
        originY: 'center',
        scaleX: scale,
        scaleY: scale,
        selectable: true,
        evented: true,
      });

      canvas.add(img);
      canvas.setActiveObject(img);
      canvas.requestRenderAll();
      return img;
    } catch (error) {
      console.error('Error loading sticker:', error);
      return null;
    }
  },

  // Delete selected object
  deleteSelected: (canvas: fabric.Canvas) => {
    const activeObjects = canvas.getActiveObjects();
    if (activeObjects.length > 0) {
      canvas.discardActiveObject();
      activeObjects.forEach(obj => canvas.remove(obj));
      canvas.requestRenderAll();
      return true;
    }
    return false;
  },

  // Flip object horizontally
  flipHorizontal: (canvas: fabric.Canvas) => {
    const activeObject = canvas.getActiveObject();
    if (activeObject) {
      activeObject.set('flipX', !activeObject.flipX);
      canvas.requestRenderAll();
      return true;
    }
    return false;
  },

  // Duplicate selected object
  duplicate: async (canvas: fabric.Canvas) => {
    const activeObject = canvas.getActiveObject();
    if (!activeObject) return null;

    try {
      const cloned = await activeObject.clone();
      cloned.set({
        left: (activeObject.left || 0) + 20,
        top: (activeObject.top || 0) + 20,
      });
      
      canvas.add(cloned);
      canvas.setActiveObject(cloned);
      canvas.requestRenderAll();
      return cloned;
    } catch (error) {
      console.error('Error duplicating object:', error);
      return null;
    }
  },

  // Set background color
  setBackgroundColor: (canvas: fabric.Canvas, color: string) => {
    canvas.backgroundColor = color;
    canvas.requestRenderAll();
  },

  // Set background image
  setBackgroundImage: async (canvas: fabric.Canvas, imageUrl: string) => {
    try {
      const img = await fabric.FabricImage.fromURL(imageUrl);
      
      // Scale to cover entire canvas
      const scaleX = canvas.width! / img.width!;
      const scaleY = canvas.height! / img.height!;
      const scale = Math.max(scaleX, scaleY);
      
      img.set({
        scaleX: scale,
        scaleY: scale,
        originX: 'center',
        originY: 'center',
        left: canvas.width! / 2,
        top: canvas.height! / 2,
      });
      
      canvas.backgroundImage = img;
      canvas.requestRenderAll();
      
      return true;
    } catch (error) {
      console.error('Error setting background image:', error);
      return false;
    }
  },

  // Clear canvas
  clear: (canvas: fabric.Canvas) => {
    canvas.clear();
    canvas.backgroundColor = '#ffffff';
    canvas.requestRenderAll();
  },

  // Get canvas as data URL
  getCanvasDataURL: (canvas: fabric.Canvas, format: string = 'png', quality?: number) => {
    return canvas.toDataURL({
      format: format as any,
      quality,
      multiplier: 1,
    });
  },

  // Load template from JSON
  loadTemplate: async (canvas: fabric.Canvas, templateData: any) => {
    try {
      canvas.clear();
      await canvas.loadFromJSON(templateData);
      canvas.requestRenderAll();
      return true;
    } catch (error) {
      console.error('Error loading template:', error);
      return false;
    }
  }
};

export const exportHelpers = {
  // Export as PDF
  exportAsPDF: async (canvas: fabric.Canvas, filename: string = 'design.pdf') => {
    try {
      const dataURL = canvas.toDataURL({
        format: 'png' as any,
        multiplier: 2, // Higher resolution
      });

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'in',
        format: [5, 7], // 5x7 inches
      });

      pdf.addImage(dataURL, 'PNG', 0, 0, 5, 7);
      pdf.save(filename);
      return true;
    } catch (error) {
      console.error('Error exporting PDF:', error);
      return false;
    }
  },

  // Export as high-quality image
  exportAsImage: (canvas: fabric.Canvas, filename: string = 'design.png', format: 'png' | 'jpeg' = 'png') => {
    try {
      const multiplier = 2; // Higher resolution
      const dataURL = canvas.toDataURL({
        format: format as any,
        multiplier,
        quality: format === 'jpeg' ? 0.9 : undefined,
      });

      // Create download link
      const link = document.createElement('a');
      link.download = filename;
      link.href = dataURL;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return true;
    } catch (error) {
      console.error('Error exporting image:', error);
      return false;
    }
  },

  // Get canvas JSON
  getCanvasJSON: (canvas: fabric.Canvas, preserveProperties?: string[]) => {
    return JSON.stringify(
      (canvas.toJSON as any)(preserveProperties)
    );
  }
};