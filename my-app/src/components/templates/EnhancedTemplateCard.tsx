'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Heart, Crown } from 'lucide-react';
import { Template } from '@/lib/types/template.types';

interface EnhancedTemplateCardProps {
  template: Template;
}

export default function EnhancedTemplateCard({ template }: EnhancedTemplateCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Generate preview and design URLs based on current dynamic routing
  const previewUrl = `/preview/${template.category}/${template.slug}/${template.id}`;
  const designUrl = `/design/${template.category}/${template.slug}/${template.id}`;

  return (
    <Link 
      href={previewUrl}
      className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        {/* Premium Icon */}
        {template.isPremium && (
          <div className="absolute top-2 left-2 z-10">
            <div className="bg-white rounded-full p-1 shadow-sm">
              <Crown 
                size={14} 
                className="text-yellow-600 fill-yellow-600"
              />
            </div>
          </div>
        )}
        
        {/* Like Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-2 right-2 z-10 bg-white rounded-full p-1 shadow-sm hover:shadow-md transition-shadow"
          aria-label="Add to favorites"
        >
          <Heart 
            size={14} 
            className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}
          />
        </button>

        {/* Template Image */}
        {!imageError ? (
          <Image
            src={template.thumbnail}
            alt={template.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <span className="text-gray-400 text-sm">Image not available</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-3">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
          {template.title}
        </h3>
        
        {/* Color customization options */}
        <div className="flex items-center gap-2 mt-2">
          <div className="w-4 h-4 rounded-full bg-white border border-gray-300"></div>
          <div className="w-4 h-4 rounded-full bg-yellow-100 border border-gray-300"></div>
          <div className="w-4 h-4 rounded-full bg-gray-100 border border-gray-300"></div>
        </div>
      </div>
    </Link>
  );
}