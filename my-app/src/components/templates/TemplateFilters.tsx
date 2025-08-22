'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

interface FilterOption {
  label: string;
  value: string;
  count?: number;
  hex?: string;
}

interface TemplateFiltersProps {
  filters: {
    subcategories: FilterOption[];
    styles: FilterOption[];
    colors: FilterOption[];
    priceRanges: FilterOption[];
  };
  currentFilters: {
    subcategory?: string;
    price?: string;
    style?: string;
    color?: string;
    sort?: string;
  };
}

// Extended color palette
const colorPalette = [
  { name: 'Red', value: 'red', hex: '#EF4444' },
  { name: 'Pink', value: 'pink', hex: '#EC4899' },
  { name: 'Rose Gold', value: 'rose-gold', hex: '#B76E79' },
  { name: 'Orange', value: 'orange', hex: '#F97316' },
  { name: 'Yellow', value: 'yellow', hex: '#FDE047' },
  { name: 'Gold', value: 'gold', hex: '#FFD700' },
  { name: 'Green', value: 'green', hex: '#22C55E' },
  { name: 'Sage', value: 'sage-green', hex: '#87A96B' },
  { name: 'Blue', value: 'blue', hex: '#3B82F6' },
  { name: 'Navy', value: 'navy', hex: '#1E3A8A' },
  { name: 'Dusty Blue', value: 'dusty-blue', hex: '#6B7BA0' },
  { name: 'Purple', value: 'purple', hex: '#A855F7' },
  { name: 'Burgundy', value: 'burgundy', hex: '#800020' },
  { name: 'Brown', value: 'brown', hex: '#92400E' },
  { name: 'Gray', value: 'gray', hex: '#6B7280' },
  { name: 'Black', value: 'black', hex: '#000000' },
  { name: 'White', value: 'white', hex: '#FFFFFF' },
  { name: 'Blush', value: 'blush', hex: '#FEC5BB' },
];

export default function TemplateFilters({ filters, currentFilters }: TemplateFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [showAllThemes, setShowAllThemes] = useState(false);
  const [showAllColors, setShowAllColors] = useState(false);

  const updateFilter = (filterType: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (filterType === 'subcategory') {
      // Navigate to new subcategory route
      if (value === 'all') {
        router.push('/invitations/wedding');
      } else {
        router.push(`/invitations/wedding/${value}`);
      }
      return;
    }

    if (value === 'all' || !value) {
      params.delete(filterType);
    } else {
      // Toggle for single select filters
      if (params.get(filterType) === value) {
        params.delete(filterType);
      } else {
        params.set(filterType, value);
      }
    }
    
    // Reset to page 1 when filters change
    params.delete('page');
    
    router.push(`${pathname}?${params.toString()}`);
  };

  const clearAllFilters = () => {
    router.push('/invitations/wedding');
  };

  const hasActiveFilters = currentFilters.subcategory || 
    Object.entries(currentFilters).some(([key, value]) => key !== 'subcategory' && value && value !== 'all');

  const isFilterActive = (filterType: string, value: string) => {
    if (filterType === 'subcategory') {
      return currentFilters.subcategory === value;
    }
    return currentFilters[filterType as keyof typeof currentFilters] === value;
  };

  // Determine how many themes to show
  const themesToShow = showAllThemes ? filters.subcategories : filters.subcategories.slice(0, 8);
  const colorsToShow = showAllColors ? colorPalette : colorPalette.slice(0, 12);

  return (
    <div className="space-y-6">
      {/* Clear All - Only show if filters active */}
      {hasActiveFilters && (
        <div className="flex justify-end">
          <button
            onClick={clearAllFilters}
            className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1"
          >
            <X size={14} />
            Clear all filters
          </button>
        </div>
      )}

      {/* Theme Filter (Previously Category/Subcategory) */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Theme</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => updateFilter('subcategory', 'all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !currentFilters.subcategory
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Themes
          </button>
          {themesToShow.map((theme) => (
            <button
              key={theme.value}
              onClick={() => updateFilter('subcategory', theme.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isFilterActive('subcategory', theme.value)
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {theme.label}
              {theme.count && (
                <span className="ml-1 opacity-75">({theme.count})</span>
              )}
            </button>
          ))}
        </div>
        {filters.subcategories.length > 8 && (
          <button
            onClick={() => setShowAllThemes(!showAllThemes)}
            className="mt-2 text-sm text-gray-600 hover:text-gray-800 flex items-center gap-1"
          >
            {showAllThemes ? (
              <>Show less <ChevronUp size={14} /></>
            ) : (
              <>Show more <ChevronDown size={14} /></>
            )}
          </button>
        )}
      </div>

      {/* Price Filter */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Price</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => updateFilter('price', 'free')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              isFilterActive('price', 'free')
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Free
          </button>
          <button
            onClick={() => updateFilter('price', 'premium')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              isFilterActive('price', 'premium')
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Premium
          </button>
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Colors</h3>
        <div className="flex flex-wrap gap-2">
          {colorsToShow.map((color) => (
            <button
              key={color.value}
              onClick={() => updateFilter('color', color.value)}
              className={`w-10 h-10 rounded-full border-2 transition-all hover:scale-110 ${
                isFilterActive('color', color.value)
                  ? 'border-gray-900 shadow-md scale-110'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
              aria-label={`Filter by ${color.name} color`}
            >
              {/* White color needs a checkmark for visibility */}
              {isFilterActive('color', color.value) && (
                <span className={`text-sm font-bold ${color.value === 'white' ? 'text-gray-800' : 'text-white'}`}>
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
        {colorPalette.length > 12 && (
          <button
            onClick={() => setShowAllColors(!showAllColors)}
            className="mt-2 text-sm text-gray-600 hover:text-gray-800 flex items-center gap-1"
          >
            {showAllColors ? (
              <>Show less <ChevronUp size={14} /></>
            ) : (
              <>Show more <ChevronDown size={14} /></>
            )}
          </button>
        )}
      </div>

      {/* Sorting */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Sort By</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => updateFilter('sort', 'popular')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !currentFilters.sort || currentFilters.sort === 'popular'
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Most Popular
          </button>
          <button
            onClick={() => updateFilter('sort', 'newest')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              isFilterActive('sort', 'newest')
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Newest
          </button>
        </div>
      </div>
    </div>
  );
}