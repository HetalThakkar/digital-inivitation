'use client';
import React from 'react';

interface CanvasContainerProps {
  canvasContainerRef: React.RefObject<HTMLDivElement | null>;
  canvasScale: number;
}

export const CanvasContainer: React.FC<CanvasContainerProps> = ({
  canvasContainerRef,
  canvasScale
}) => {
  return (
    <div className="relative bg-white shadow-inner overflow-hidden flex items-center justify-center min-h-[500px]">
      {/* Canvas Drop Shadow */}
      <div 
        className="absolute bg-black/10 rounded-lg"
        style={{
          width: `${480 * canvasScale + 8}px`,
          height: `${640 * canvasScale + 8}px`,
          transform: 'translate(4px, 4px)'
        }}
      />
      
      {/* Canvas Container */}
      <div
        ref={canvasContainerRef}
        className="relative bg-white rounded-lg shadow-lg overflow-hidden"
        style={{
          width: `${480 * canvasScale}px`,
          height: `${640 * canvasScale}px`,
        }}
      >
        {/* Canvas will be inserted here by Fabric.js */}
      </div>
    </div>
  );
};