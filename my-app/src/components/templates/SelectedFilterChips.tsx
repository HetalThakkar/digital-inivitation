'use client';

import { X } from 'lucide-react';

interface FilterChip {
  key: string;
  value: string;
  label: string;
}

interface SelectedFilterChipsProps {
  activeFilters: FilterChip[];
  onRemoveFilter: (key: string, value: string) => void;
  onClearAll: () => void;
}

export default function SelectedFilterChips({ 
  activeFilters, 
  onRemoveFilter, 
  onClearAll 
}: SelectedFilterChipsProps) {
  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-900">
          Active Filters ({activeFilters.length})
        </h3>
        <button
          onClick={onClearAll}
          className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1"
        >
          <X size={14} />
          Clear all
        </button>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {activeFilters.map((filter) => (
          <div
            key={`${filter.key}-${filter.value}`}
            className="bg-gray-100 text-gray-700 px-3 py-2 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-200 transition-colors"
          >
            <span>{filter.label}</span>
                              <button
                    onClick={() => onRemoveFilter(filter.key, filter.value)}
                    className="text-gray-500 hover:text-gray-700 transition-colors"
                    aria-label={`Remove ${filter.label} filter`}
                  >
                    <X size={12} />
                  </button>
          </div>
        ))}
      </div>
    </div>
  );
} 