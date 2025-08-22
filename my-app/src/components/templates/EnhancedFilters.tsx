'use client';

import { useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronDown, ChevronUp, X, Search, SlidersHorizontal, Filter } from 'lucide-react';

interface FilterOption {
  label: string;
  value: string;
  count?: number;
  hex?: string;
}

interface EnhancedFiltersProps {
  category: string;
  subcategory?: string;
  availableFilters: {
    subcategories: FilterOption[];
    styles: FilterOption[];
    colors: FilterOption[];
    priceRanges: FilterOption[];
    orientations: FilterOption[];
  };
  currentFilters: {
    subcategory?: string;
    price?: string | string[];
    style?: string | string[];
    color?: string | string[];
    orientation?: string | string[];
    sort?: string;
    search?: string | string[];
  };
  templateCount?: number;
  onFilterChange?: (activeFilters: Array<{key: string, value: string, label: string}>) => void;
}

// Extended color palette matching the screenshot
const colorPalette = [
  { name: 'Black', value: 'black', hex: '#000000' },
  { name: 'Gray', value: 'gray', hex: '#6B7280' },
  { name: 'White', value: 'white', hex: '#FFFFFF' },
  { name: 'Red', value: 'red', hex: '#EF4444' },
  { name: 'Purple', value: 'purple', hex: '#A855F7' },
  { name: 'Pink', value: 'pink', hex: '#EC4899' },
  { name: 'Green', value: 'green', hex: '#22C55E' },
  { name: 'Light Green', value: 'light-green', hex: '#86EFAC' },
  { name: 'Blue', value: 'blue', hex: '#3B82F6' },
  { name: 'Dark Blue', value: 'dark-blue', hex: '#1E3A8A' },
  { name: 'Light Blue', value: 'light-blue', hex: '#93C5FD' },
  { name: 'Gold', value: 'gold', hex: '#FFD700' },
  { name: 'Beige', value: 'beige', hex: '#F5F5DC' },
  { name: 'Yellow', value: 'yellow', hex: '#FDE047' },
  { name: 'Brown', value: 'brown', hex: '#92400E' },
  { name: 'Orange', value: 'orange', hex: '#F97316' },
];

export default function EnhancedFilters({ 
  category, 
  subcategory, 
  availableFilters, 
  currentFilters,
  templateCount = 0,
  onFilterChange
}: EnhancedFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const [showAllThemes, setShowAllThemes] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Helper function to get filter label
  const getFilterLabel = (key: string, value: string) => {
    switch (key) {
      case 'style':
        const styleOption = availableFilters.styles.find(s => s.value === value);
        return styleOption?.label || value;
      case 'color':
        const colorOption = colorPalette.find(c => c.value === value);
        return colorOption?.name || value;
      case 'price':
        return value === 'free' ? 'Free' : 'Premium';
      case 'orientation':
        return value.charAt(0).toUpperCase() + value.slice(1);
      case 'search':
        return 'With photo';
      case 'sort':
        return value === 'popular' ? 'Most Popular' : 'Newest';
      default:
        return value;
    }
  };

  // Helper function to check if a filter value is active
  const isFilterActive = (key: string, value: string) => {
    const currentValues = searchParams.getAll(key);
    return currentValues.includes(value);
  };

  // Get active filters for chips
  const activeFilters = Object.entries(currentFilters)
    .filter(([key, value]) => {
      if (key === 'sort') return false;
      if (Array.isArray(value)) {
        return value.length > 0;
      }
      return value && value !== 'all';
    })
    .flatMap(([key, value]) => {
      if (Array.isArray(value)) {
        return value.map(v => ({
          key,
          value: v,
          label: getFilterLabel(key, v)
        }));
      } else if (value && value !== 'all') {
        return [{
          key,
          value: value as string,
          label: getFilterLabel(key, value as string)
        }];
      }
      return [];
    });

  // Notify parent component of filter changes
  if (onFilterChange) {
    onFilterChange(activeFilters);
  }

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams);
    
    if (value && value !== 'all') {
      // Get current values for this filter
      const currentValues = params.getAll(key);
      
      if (currentValues.includes(value)) {
        // Remove the value if it's already selected (toggle)
        const newValues = currentValues.filter(v => v !== value);
        params.delete(key);
        newValues.forEach(v => params.append(key, v));
      } else {
        // Add the new value
        params.append(key, value);
      }
    } else {
      params.delete(key);
    }
    
    // Reset to first page when filters change
    params.delete('page');
    
    router.push(`${pathname}?${params.toString()}`);
  };

  const removeFilter = (key: string) => {
    const params = new URLSearchParams(searchParams);
    params.delete(key);
    params.delete('page');
    router.push(`${pathname}?${params.toString()}`);
  };

  const clearAllFilters = () => {
    const params = new URLSearchParams(searchParams);
    // Clear all filter parameters
    params.delete('style');
    params.delete('price');
    params.delete('color');
    params.delete('orientation');
    params.delete('search');
    params.delete('sort');
    params.delete('page');
    router.push(`${pathname}?${params.toString()}`);
  };

  const hasActiveFilters = Object.entries(currentFilters).some(([key, value]) => 
    value && value !== 'all' && key !== 'sort' // Don't count sort as an active filter
  );
  const activeFilterCount = Object.entries(currentFilters).filter(([key, value]) => 
    value && value !== 'all' && key !== 'sort'
  ).length;

  // Theme options based on the screenshot
  const themeOptions = [
    { label: 'AI', value: 'ai' },
    { label: 'Beach', value: 'beach' },
    { label: 'Destination', value: 'destination' },
    { label: 'Elegant', value: 'elegant' },
    { label: 'Floral', value: 'floral' },
    { label: 'Indian', value: 'indian' },
    { label: 'Modern', value: 'modern' },
    { label: 'Photo', value: 'photo' },
    { label: 'Premium', value: 'premium' },
    { label: 'Rustic', value: 'rustic' },
    { label: 'Simple', value: 'simple' },
    { label: 'Spring', value: 'spring' },
  ];

  const themesToShow = showAllThemes ? themeOptions : themeOptions.slice(0, 9);

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="flex items-center justify-center gap-2 w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm"
        >
          <Filter className="w-4 h-4" />
          Filters 
          {activeFilterCount > 0 && (
            <span className="bg-purple-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Filter Panel */}
      <div className={`
        ${showMobileFilters ? 'block' : 'hidden lg:block'}
        bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden
      `}>
        <div className="p-4 space-y-6">

          {/* Theme Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Theme</h3>
            <div className="flex flex-wrap gap-2">
              {themesToShow.map((theme) => (
                <button
                  key={theme.value}
                  onClick={() => updateFilter('style', theme.value)}
                  className={`px-3 py-2 rounded-full text-sm font-medium transition-colors border ${
                    isFilterActive('style', theme.value)
                      ? 'bg-gray-100 text-gray-900 border-gray-300'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {theme.label}
                </button>
              ))}
            </div>
            {themeOptions.length > 9 && (
              <button
                onClick={() => setShowAllThemes(!showAllThemes)}
                className="mt-2 text-sm text-gray-600 hover:text-gray-800"
              >
                Show more
              </button>
            )}
          </div>

          {/* Price Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Price</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => updateFilter('price', 'free')}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors border ${
                  isFilterActive('price', 'free')
                    ? 'bg-gray-100 text-gray-900 border-gray-300'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                Free
              </button>
              <button
                onClick={() => updateFilter('price', 'premium')}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors border ${
                  isFilterActive('price', 'premium')
                    ? 'bg-gray-100 text-gray-900 border-gray-300'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                Premium
              </button>
            </div>
          </div>

          {/* Color Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Color</h3>
            <div className="grid grid-cols-8 gap-2">
              {colorPalette.map((color) => (
                <button
                  key={color.value}
                  onClick={() => updateFilter('color', color.value)}
                  className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                    isFilterActive('color', color.value)
                      ? 'border-gray-900 shadow-md scale-110'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                  aria-label={`Filter by ${color.name} color`}
                >
                  {isFilterActive('color', color.value) && (
                    <span className={`text-xs font-bold ${color.value === 'white' ? 'text-gray-800' : 'text-white'}`}>
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Photo Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Photo</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => updateFilter('search', 'with-photo')}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors border ${
                  isFilterActive('search', 'with-photo')
                    ? 'bg-gray-100 text-gray-900 border-gray-300'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                With photo
              </button>
            </div>
          </div>

          {/* Orientation Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Orientation</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => updateFilter('orientation', 'portrait')}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors border ${
                  isFilterActive('orientation', 'portrait')
                    ? 'bg-gray-100 text-gray-900 border-gray-300'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                Portrait
              </button>
              <button
                onClick={() => updateFilter('orientation', 'landscape')}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors border ${
                  isFilterActive('orientation', 'landscape')
                    ? 'bg-gray-100 text-gray-900 border-gray-300'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                Landscape
              </button>
              <button
                onClick={() => updateFilter('orientation', 'square')}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors border ${
                  isFilterActive('orientation', 'square')
                    ? 'bg-gray-100 text-gray-900 border-gray-300'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                Square
              </button>
            </div>
          </div>

          {/* Sort by Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Sort by</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => updateFilter('sort', 'popular')}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors border ${
                  !currentFilters.sort || currentFilters.sort === 'popular'
                    ? 'bg-gray-100 text-gray-900 border-gray-300'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                Most popular
              </button>
              <button
                onClick={() => updateFilter('sort', 'newest')}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors border ${
                  currentFilters.sort === 'newest'
                    ? 'bg-gray-100 text-gray-900 border-gray-300'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                Newest
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile backdrop */}
      {showMobileFilters && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setShowMobileFilters(false)}
        />
      )}
    </>
  );
}