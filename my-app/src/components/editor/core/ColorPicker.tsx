'use client';
import React from 'react';
import { SketchPicker } from 'react-color';
import type { ColorPickerProps } from '../types';

export const ColorPicker: React.FC<ColorPickerProps> = ({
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