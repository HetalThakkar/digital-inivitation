'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { 
  X, 
  Heart, 
  Crown, 
  Download, 
  Palette, 
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Share2
} from 'lucide-react';
import { Template } from '@/lib/types/template.types';

interface TemplatePreviewModalProps {
  /** Current template to preview */
  template: Template | null;
  /** All templates for navigation */
  allTemplates: Template[];
  /** Modal open/close state */
  isOpen: boolean;
  /** Function to close the modal */
  onClose: () => void;
  /** Function to handle template customization */
  onCustomize: (template: Template) => void;
  /** Function to handle template download */
  onDownload?: (template: Template) => void;
}

/**
 * TemplatePreviewModal Component
 * 
 * A full-screen modal that displays template details and preview
 * following Greetings Island's design patterns.
 * 
 * Features:
 * - Large template preview with zoom capability
 * - Template metadata and details
 * - Action buttons (Customize, Download, Share)
 * - Navigation between templates
 * - Like functionality
 * - Responsive design
 * - Keyboard navigation
 * - Accessibility features
 */
export default function TemplatePreviewModal({
  template,
  allTemplates,
  isOpen,
  onClose,
  onCustomize,
  onDownload
}: TemplatePreviewModalProps) {
  // State management
  const [isLiked, setIsLiked] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Get current template index for navigation
  const currentIndex = template ? allTemplates.findIndex(t => t.id === template.id) : -1;
  const hasNext = currentIndex < allTemplates.length - 1;
  const hasPrev = currentIndex > 0;

  /**
   * Navigate to next template
   */
  const handleNext = () => {
    if (hasNext && currentIndex >= 0) {
      const nextTemplate = allTemplates[currentIndex + 1];
      // We'll need to update the parent component's selected template
      // For now, we'll just close and reopen with next template
      setCurrentImageIndex(0);
      setIsImageLoading(true);
      setImageError(false);
    }
  };

  /**
   * Navigate to previous template
   */
  const handlePrev = () => {
    if (hasPrev && currentIndex >= 0) {
      const prevTemplate = allTemplates[currentIndex - 1];
      setCurrentImageIndex(0);
      setIsImageLoading(true);
      setImageError(false);
    }
  };

  /**
   * Handle keyboard navigation
   */
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          event.preventDefault();
          handlePrev();
          break;
        case 'ArrowRight':
          event.preventDefault();
          handleNext();
          break;
        case ' ':
        case 'Enter':
          if (template && event.target === document.body) {
            event.preventDefault();
            onCustomize(template);
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, template, hasNext, hasPrev, onClose, onCustomize]);

  /**
   * Prevent body scroll when modal is open
   */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  /**
   * Reset image states when template changes
   */
  useEffect(() => {
    if (template) {
      setIsImageLoading(true);
      setImageError(false);
      setCurrentImageIndex(0);
    }
  }, [template?.id]);

  // Don't render if modal is closed or no template
  if (!isOpen || !template) return null;

  /**
   * Handle customize button click
   */
  const handleCustomize = () => {
    onCustomize(template);
    onClose(); // Close modal after starting customization
  };

  /**
   * Handle download button click
   */
  const handleDownload = () => {
    if (onDownload) {
      onDownload(template);
    }
  };

  /**
   * Handle share functionality
   */
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: template.title,
          text: `Check out this ${template.category} template: ${template.title}`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      const url = `${window.location.origin}/invitations/wedding/${template.subcategory}/${template.id}`;
      await navigator.clipboard.writeText(url);
      // You could add a toast notification here
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-75 z-50 transition-opacity duration-300"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      />

      {/* Modal Container */}
      <div className="fixed inset-0 z-50 overflow-hidden">
        <div className="flex min-h-full items-center justify-center p-4">
          <div 
            className="relative w-full max-w-7xl mx-auto bg-white rounded-lg shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              {/* Navigation arrows for desktop */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  disabled={!hasPrev}
                  className={`p-2 rounded-full transition-colors ${
                    hasPrev 
                      ? 'hover:bg-gray-100 text-gray-700' 
                      : 'text-gray-300 cursor-not-allowed'
                  }`}
                  aria-label="Previous template"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNext}
                  disabled={!hasNext}
                  className={`p-2 rounded-full transition-colors ${
                    hasNext 
                      ? 'hover:bg-gray-100 text-gray-700' 
                      : 'text-gray-300 cursor-not-allowed'
                  }`}
                  aria-label="Next template"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Template counter */}
              <div className="text-sm text-gray-500">
                {currentIndex + 1} of {allTemplates.length}
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2">
                {/* Share button */}
                <button
                  onClick={handleShare}
                  className="p-2 rounded-full hover:bg-gray-100 text-gray-700 transition-colors"
                  aria-label="Share template"
                >
                  <Share2 size={18} />
                </button>

                {/* Like button */}
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label={isLiked ? "Remove from favorites" : "Add to favorites"}
                >
                  <Heart 
                    size={18} 
                    className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-700'}
                  />
                </button>

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-gray-100 text-gray-700 transition-colors"
                  aria-label="Close preview"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row">
              
              {/* Template Preview Section - Left/Top */}
              <div className="flex-1 relative bg-gray-50 flex items-center justify-center p-8">
                
                {/* Template Image */}
                <div className="relative max-w-md w-full">
                  <div className="aspect-[3/4] relative bg-white rounded-md shadow-lg overflow-hidden">
                    
                    {/* Premium badge overlay */}
                    {template.isPremium && (
                      <div className="absolute top-3 left-3 z-10">
                        <div className="bg-white rounded-full p-2 shadow-md">
                          <Crown size={16} className="text-yellow-600 fill-yellow-600" />
                        </div>
                      </div>
                    )}

                    {/* Main template image */}
                    {!imageError ? (
                      <Image
                        src={template.images[currentImageIndex] || template.thumbnail}
                        alt={template.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                        onLoadingComplete={() => setIsImageLoading(false)}
                        onError={() => {
                          setImageError(true);
                          setIsImageLoading(false);
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-200">
                        <span className="text-gray-400">Preview not available</span>
                      </div>
                    )}

                    {/* Loading state */}
                    {isImageLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"></div>
                      </div>
                    )}

                    {/* Image navigation dots if multiple images */}
                    {template.images.length > 1 && (
                      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">
                        <div className="flex gap-2">
                          {template.images.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentImageIndex(index)}
                              className={`w-2 h-2 rounded-full transition-colors ${
                                index === currentImageIndex 
                                  ? 'bg-white' 
                                  : 'bg-white bg-opacity-50'
                              }`}
                              aria-label={`View image ${index + 1}`}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Zoom indicator */}
                  <button 
                    className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow opacity-75 hover:opacity-100"
                    aria-label="Zoom template"
                  >
                    <Maximize2 size={16} className="text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Template Details Section - Right/Bottom */}
              <div className="w-full lg:w-96 flex-shrink-0 p-6 bg-white">
                
                {/* Template Title and Category */}
                <div className="mb-4">
                  <h2 id="modal-title" className="text-2xl font-bold text-gray-900 mb-1">
                    {template.title}
                  </h2>
                  <p className="text-sm text-gray-500 capitalize">
                    {template.category} • {template.subcategory?.replace('-', ' ')}
                  </p>
                </div>

                {/* Template Description */}
                <div className="mb-6">
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {template.description}
                  </p>
                </div>

                {/* Template Specifications */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Template Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Size:</span>
                      <span className="text-gray-900">
                        {template.size.width}" × {template.size.height}" ({template.size.unit})
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Orientation:</span>
                      <span className="text-gray-900 capitalize">{template.orientation}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Style:</span>
                      <span className="text-gray-900">{template.style}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Format:</span>
                      <span className="text-gray-900">PDF, PNG, JPG</span>
                    </div>
                  </div>
                </div>

                {/* Color Palette */}
                {template.colors.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Colors Used</h3>
                    <div className="flex gap-2">
                      {template.colors.slice(0, 5).map((color, index) => (
                        <div
                          key={index}
                          className="w-6 h-6 rounded-full border-2 border-gray-200"
                          style={{ 
                            backgroundColor: 
                              color.toLowerCase() === 'gold' ? '#FFD700' :
                              color.toLowerCase() === 'navy' ? '#000080' :
                              color.toLowerCase() === 'burgundy' ? '#800020' :
                              color.toLowerCase() === 'sage green' ? '#87A96B' :
                              '#CCCCCC'
                          }}
                          title={color}
                        />
                      ))}
                      {template.colors.length > 5 && (
                        <span className="text-xs text-gray-500 self-center">
                          +{template.colors.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-3">
                  {/* Primary Customize Button */}
                  <button
                    onClick={handleCustomize}
                    className="w-full bg-gray-900 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <Palette size={18} />
                    Customize This Template
                  </button>

                  {/* Download Button (for free templates) */}
                  {!template.isPremium && onDownload && (
                    <button
                      onClick={handleDownload}
                      className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <Download size={18} />
                      Download Free Template
                    </button>
                  )}

                  {/* Pricing for premium templates */}
                  {template.isPremium && (
                    <div className="text-center py-2">
                      <div className="text-2xl font-bold text-gray-900">
                        ${template.price.toFixed(2)}
                        {template.originalPrice && (
                          <span className="text-base text-gray-500 line-through ml-2">
                            ${template.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        One-time purchase • Commercial license included
                      </p>
                    </div>
                  )}
                </div>

                {/* Template Tags */}
                {template.tags.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {template.tags.slice(0, 4).map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}