'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Crown } from 'lucide-react';
import { Template } from '@/lib/types/template.types';  // Use your existing type
import { useState } from 'react';

interface TemplateCardProps {
  template: Template;
}

export default function TemplateCard({ template }: TemplateCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Create URLs using available template properties
  const previewUrl = `/preview/invitations/${template.subcategory}/${template.id}`;
  const editorUrl = `/design/invitations/${template.subcategory}/${template.id}`;

  return (
    <div 
      className="group relative bg-white rounded-md overflow-hidden hover:shadow-lg transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <Link 
        href={previewUrl}
        className="block relative aspect-[3/4] overflow-hidden bg-gray-100"
      >
        {/* Icons - Always visible */}
        <div className="absolute top-2 left-2 right-2 z-10 flex justify-between">
          {/* Premium Icon */}
          {template.isPremium && (
            <div className="bg-white rounded-full p-1.5 shadow-sm">
              <Crown 
                size={16} 
                className="text-yellow-600 fill-yellow-600"
              />
            </div>
          )}
          {!template.isPremium && <div />}
          
          {/* Like Icon */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsLiked(!isLiked);
            }}
            className="bg-white rounded-full p-1.5 shadow-sm hover:shadow-md transition-shadow"
            aria-label="Add to favorites"
          >
            <Heart 
              size={16} 
              className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}
            />
          </button>
        </div>

        {/* Template Image */}
        <div className="relative w-full h-full">
          {!imageError ? (
            <Image
              src={template.thumbnail}
              alt={template.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              <span className="text-gray-400">Image not available</span>
            </div>
          )}
        </div>

        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex flex-col gap-2">
            <Link
              href={previewUrl}
              className="bg-white text-gray-900 px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors text-center"
              onClick={(e) => e.stopPropagation()}
            >
              Preview
            </Link>
            <Link
              href={editorUrl}
              className="bg-gray-900 text-white px-6 py-2 rounded-full font-medium hover:bg-gray-800 transition-colors text-center"
              onClick={(e) => e.stopPropagation()}
            >
              Customize
            </Link>
          </div>
        </div>
      </Link>

      {/* Card Content - Simplified */}
      <div className="p-3">
        <h3 className="text-sm text-gray-500 line-clamp-1">
          {template.title}
        </h3>
      </div>
    </div>
  );
}