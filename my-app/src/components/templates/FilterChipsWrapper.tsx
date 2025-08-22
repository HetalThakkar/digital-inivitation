'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import SelectedFilterChips from './SelectedFilterChips';

interface FilterChip {
  key: string;
  value: string;
  label: string;
}

interface FilterChipsWrapperProps {
  activeFilters: FilterChip[];
}

export default function FilterChipsWrapper({ activeFilters }: FilterChipsWrapperProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleRemoveFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    const currentValues = params.getAll(key);
    const newValues = currentValues.filter(v => v !== value);
    
    // Remove the key and add back the remaining values
    params.delete(key);
    newValues.forEach(v => params.append(key, v));
    params.delete('page');
    
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleClearAll = () => {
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

  return (
    <SelectedFilterChips
      activeFilters={activeFilters}
      onRemoveFilter={handleRemoveFilter}
      onClearAll={handleClearAll}
    />
  );
} 