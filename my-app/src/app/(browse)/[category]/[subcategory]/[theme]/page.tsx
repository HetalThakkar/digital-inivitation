// src/app/(browse)/[category]/[subcategory]/[theme]/page.tsx
import { getEnhancedTemplatesByTheme, getAvailableFilters, ENHANCED_MOCK_TEMPLATES } from '@/lib/data/enhanced-templates';
import EnhancedTemplateGrid from '@/components/templates/EnhancedTemplateGrid';
import EnhancedFilters from '@/components/templates/EnhancedFilters';
import FilterChipsWrapper from '@/components/templates/FilterChipsWrapper';
import EnhancedBreadcrumb from '@/components/layout/EnhancedBreadcrumb';
import TemplatePagination from '@/components/templates/TemplatePagination';
import { Suspense } from 'react';
import { Search, Filter, Grid3X3, List } from 'lucide-react';

interface ThemePageProps {
  params: Promise<{
    category: string;    // invitations, cards, announcements
    subcategory: string; // wedding, birthday, baby-shower
    theme: string;       // theme-elegant, theme-modern
  }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ThemePage({ params, searchParams }: ThemePageProps) {
  const { category, subcategory, theme } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  
  // Get templates for this theme
  const allTemplates = getEnhancedTemplatesByTheme(category, subcategory, theme);
  
  // Extract current filters and pagination from search params
  const currentFilters = {
    subcategory: typeof resolvedSearchParams.subcategory === 'string' ? resolvedSearchParams.subcategory : undefined,
    price: Array.isArray(resolvedSearchParams.price) ? resolvedSearchParams.price : 
          typeof resolvedSearchParams.price === 'string' ? [resolvedSearchParams.price] : [],
    style: Array.isArray(resolvedSearchParams.style) ? resolvedSearchParams.style : 
           typeof resolvedSearchParams.style === 'string' ? [resolvedSearchParams.style] : [],
    color: Array.isArray(resolvedSearchParams.color) ? resolvedSearchParams.color : 
           typeof resolvedSearchParams.color === 'string' ? [resolvedSearchParams.color] : [],
    orientation: Array.isArray(resolvedSearchParams.orientation) ? resolvedSearchParams.orientation : 
                typeof resolvedSearchParams.orientation === 'string' ? [resolvedSearchParams.orientation] : [],
    sort: typeof resolvedSearchParams.sort === 'string' ? resolvedSearchParams.sort : 'popular',
    search: Array.isArray(resolvedSearchParams.search) ? resolvedSearchParams.search : 
            typeof resolvedSearchParams.search === 'string' ? [resolvedSearchParams.search] : [],
  };
  
  // Pagination settings
  const itemsPerPage = 12;
  const currentPage = Math.max(1, parseInt(typeof resolvedSearchParams.page === 'string' ? resolvedSearchParams.page : '1') || 1);
  
  // Filter templates based on current filters
  let filteredTemplates = allTemplates;
  
  if (currentFilters.price.length > 0) {
    filteredTemplates = filteredTemplates.filter(t => {
      if (currentFilters.price.includes('free') && currentFilters.price.includes('premium')) {
        return true; // Show all if both are selected
      } else if (currentFilters.price.includes('free')) {
        return t.price === 0;
      } else if (currentFilters.price.includes('premium')) {
        return t.price > 0;
      }
      return false;
    });
  }
  
  if (currentFilters.style.length > 0) {
    filteredTemplates = filteredTemplates.filter(t => 
      currentFilters.style.includes(t.style)
    );
  }
  
  if (currentFilters.color.length > 0) {
    filteredTemplates = filteredTemplates.filter(t => 
      t.colors.some(color => 
        currentFilters.color.some(filterColor => 
          color.toLowerCase().includes(filterColor.toLowerCase())
        )
      )
    );
  }
  
  if (currentFilters.orientation.length > 0) {
    filteredTemplates = filteredTemplates.filter(t => 
      currentFilters.orientation.includes(t.orientation)
    );
  }
  
  if (currentFilters.search.length > 0) {
    filteredTemplates = filteredTemplates.filter(t => 
      currentFilters.search.some(searchTerm => {
        const term = searchTerm.toLowerCase();
        return t.title.toLowerCase().includes(term) ||
               t.description.toLowerCase().includes(term) ||
               t.tags.some(tag => tag.toLowerCase().includes(term));
      })
    );
  }
  
  // Sort templates
  switch (currentFilters.sort) {
    case 'newest':
      filteredTemplates.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'rating':
      filteredTemplates.sort((a, b) => b.rating - a.rating);
      break;
    case 'price-low':
      filteredTemplates.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredTemplates.sort((a, b) => b.price - a.price);
      break;
    case 'downloads':
      filteredTemplates.sort((a, b) => b.downloads - a.downloads);
      break;
    default: // popular
      filteredTemplates.sort((a, b) => (b.downloads + b.likes) - (a.downloads + a.likes));
  }
  
  // Calculate pagination
  const totalItems = filteredTemplates.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTemplates = filteredTemplates.slice(startIndex, endIndex);
  
  // Generate available filters
  const availableFilters = {
    ...getAvailableFilters(allTemplates),
    subcategories: [] // Add empty subcategories array since we're already in a subcategory
  };
  
  const themeName = theme.replace('theme-', '').replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
  const subcategoryName = subcategory.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
  const categoryName = category.replace(/\b\w/g, l => l.toUpperCase());
  
  // Build breadcrumb items
  const breadcrumbItems = [
    { label: categoryName, href: `/${category}` },
    { label: subcategoryName, href: `/${category}/${subcategory}` },
    { label: themeName, isActive: true }
  ];

  // Helper function to get filter label
  const getFilterLabel = (key: string, value: string) => {
    if (!value) return '';
    
    switch (key) {
      case 'style':
        return value.charAt(0).toUpperCase() + value.slice(1);
      case 'color':
        return value.charAt(0).toUpperCase() + value.slice(1);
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

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <EnhancedBreadcrumb items={breadcrumbItems} className="mb-4" />
        </div>
      </div>

      {/* Beautiful Hero Section */}
      <div className="relative bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-6">
          <div className="text-center text-white">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Create Something
              <span className="block text-yellow-300">Extraordinary</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              Transform your ideas into stunning designs with our professional templates
            </p>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-yellow-300/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-pink-300/20 rounded-full blur-lg"></div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className="w-80 flex-shrink-0">
            <Suspense fallback={<FilterSkeleton />}>
              <EnhancedFilters
                category={category}
                subcategory={subcategory}
                availableFilters={availableFilters}
                currentFilters={currentFilters}
                templateCount={filteredTemplates.length}
              />
            </Suspense>
          </div>
          
          {/* Main Content */}
          <div className="flex-1">
            {/* Selected Filter Chips */}
            <FilterChipsWrapper activeFilters={activeFilters} />

            <Suspense fallback={<GridSkeleton />}>
              <EnhancedTemplateGrid
                templates={paginatedTemplates}
                loading={false}
              />
            </Suspense>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12">
                <TemplatePagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  hasNext={currentPage < totalPages}
                  hasPrev={currentPage > 1}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Loading Components
function FilterSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-4 space-y-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>
          <div className="space-y-2">
            <div className="h-8 bg-gray-200 rounded-lg"></div>
            <div className="h-8 bg-gray-200 rounded-lg"></div>
            <div className="h-8 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {[...Array(12)].map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-[3/4] bg-gray-200 rounded-lg mb-3"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}