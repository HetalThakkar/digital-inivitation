'use client';
import * as fabric from 'fabric';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useUndoRedo } from './hooks/useUndoRedo';
import { useTextMenu } from './hooks/useTextMenu';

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

interface FabricEditorProps {
  initialTemplate?: any;
  onCanvasReady?: (canvas: fabric.Canvas) => void;
}

const FabricEditor: React.FC<FabricEditorProps> = ({ initialTemplate, onCanvasReady }) => {
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [canvasScale, setCanvasScale] = useState(1);
  const [bgColor, setBgColor] = useState('#ffffff');
  const templateLoadedRef = useRef(false);

  // Use the custom hooks
  const undoRedoHook = useUndoRedo(canvas);
  const textMenuHook = useTextMenu(canvas);

  // Load template data into canvas
  const loadTemplateData = useCallback(async (canvasInstance: fabric.Canvas, template: any) => {
    if (!template || templateLoadedRef.current) return;

    try {
      console.log('Loading template data:', template);
      console.log('Template objects:', template.objects);

      if (template.width && template.height) {
        canvasInstance.setDimensions({
          width: template.width,
          height: template.height
        });
        console.log('Canvas dimensions set to:', template.width, 'x', template.height);
      }

      if (template.background) {
        canvasInstance.backgroundColor = template.background;
        setBgColor(template.background);
        console.log('Background color set to:', template.background);
      }

      // Load background image if available
      if (template.backgroundImage) {
        try {
          fabric.Image.fromURL(template.backgroundImage, (img) => {
            // Scale image to cover entire canvas
            const scaleX = canvasInstance.width! / img.width!;
            const scaleY = canvasInstance.height! / img.height!;
            const scale = Math.max(scaleX, scaleY);
            
            img.set({
              scaleX: scale,
              scaleY: scale,
              originX: 'center',
              originY: 'center',
              left: canvasInstance.width! / 2,
              top: canvasInstance.height! / 2,
              selectable: false,
              evented: false
            });
            
            canvasInstance.setBackgroundImage(img, canvasInstance.renderAll.bind(canvasInstance));
            console.log('Background image loaded:', template.backgroundImage);
          });
        } catch (error) {
          console.error('Error loading background image:', error);
        }
      }

      if (template.objects && Array.isArray(template.objects)) {
        console.log('Loading template objects:', template.objects.length);
        canvasInstance.clear();

        for (const objData of template.objects) {
          try {
            console.log('Processing object:', objData);
            if (objData.type === 'textbox' || objData.type === 'i-text') {
              const textObj = new fabric.Textbox(objData.text || 'Sample Text', {
                left: objData.left || 100,
                top: objData.top || 100,
                width: objData.width || 200,
                height: objData.height || 50,
                fill: objData.fill || '#000000',
                fontSize: objData.fontSize || 24,
                fontFamily: objData.fontFamily || 'Arial',
                textAlign: objData.textAlign || 'center',
                originX: objData.originX || 'center',
                originY: objData.originY || 'center',
                selectable: true,
                editable: true
              });
              canvasInstance.add(textObj);
              console.log('Added text object:', textObj);
              console.log('Text object position:', { left: textObj.left, top: textObj.top, width: textObj.width, height: textObj.height });
              console.log('Canvas objects count:', canvasInstance.getObjects().length);
            } else if (objData.type === 'rect') {
              const rectObj = new fabric.Rect({
                left: objData.left || 50,
                top: objData.top || 200,
                width: objData.width || 300,
                height: objData.height || 200,
                fill: objData.fill || '#f0f0f0',
                stroke: objData.stroke || '#cccccc',
                strokeWidth: objData.strokeWidth || 2,
                rx: objData.rx || 10,
                ry: objData.ry || 10,
                selectable: true
              });
              canvasInstance.add(rectObj);
              console.log('Added rectangle object:', rectObj);
              console.log('Rect object position:', { left: rectObj.left, top: rectObj.top, width: rectObj.width, height: rectObj.height });
              console.log('Canvas objects count:', canvasInstance.getObjects().length);
            } else if (objData.type === 'image' && objData.src) {
              // TODO: Implement image loading from URL
              console.log('Image loading not implemented yet:', objData.src);
            }
          } catch (objError) {
            console.error('Error loading object:', objData, objError);
          }
        }
        canvasInstance.requestRenderAll();
        console.log('Template loading completed');
      }
      templateLoadedRef.current = true;
      if (undoRedoHook) {
        undoRedoHook.saveState('Template loaded');
      }
    } catch (error) {
      console.error('Error loading template data:', error);
    }
  }, []);

  // Initialize canvas
  useEffect(() => {
    const canvasInstance = new fabric.Canvas('greetingCanvas', {
      width: initialTemplate?.width || CANVAS_CONFIG.WIDTH,
      height: initialTemplate?.height || CANVAS_CONFIG.HEIGHT,
      backgroundColor: initialTemplate?.background || CANVAS_CONFIG.BACKGROUND_COLOR,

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
    console.log('Initial template provided:', initialTemplate);

    // Notify parent component that canvas is ready
    if (onCanvasReady) {
      onCanvasReady(canvasInstance);
    }

    // Cleanup
    return () => {
      canvasInstance.dispose();
      console.log('Canvas disposed');
    };
  }, []);

  // Load template data when canvas is ready and initialTemplate changes
  useEffect(() => {
    if (canvas && initialTemplate && !templateLoadedRef.current) {
      console.log('About to load template data...');
      loadTemplateData(canvas, initialTemplate);
    }
  }, [canvas, initialTemplate]);

  // Responsive scaling for container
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
      const scaleX = availableWidth / (canvas.getWidth() || CANVAS_CONFIG.WIDTH);
      const scaleY = availableHeight / (canvas.getHeight() || CANVAS_CONFIG.HEIGHT);

      // Use smaller scale to ensure canvas fits
      const scale = Math.min(scaleX, scaleY, 1); // Don't scale up beyond 1x

      console.log('Canvas scaling:', {
        containerWidth,
        containerHeight,
        canvasWidth: canvas.getWidth(),
        canvasHeight: canvas.getHeight(),
        scaleX,
        scaleY,
        finalScale: scale
      });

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

  return (
    <div
      ref={canvasContainerRef}
      className="flex-1 flex items-center justify-center overflow-hidden bg-gray-100"
      style={{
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
        }}
      >
        {/* Canvas Shadow Box */}
        <div className="bg-white">
          {/* The actual Fabric.js Canvas */}
          <canvas id="greetingCanvas" />
        </div>
      </div>
    </div>
  );
};

export default FabricEditor;