import { Suspense } from 'react';
import { templateService } from '@/lib/services/templateService';
import TemplateGrid from '@/components/templates/TemplateGrid';
import TemplateFilters from '@/components/templates/TemplateFilters';
import TemplatePagination from '@/components/templates/TemplatePagination';
import { TemplateQueryParams } from '@/lib/types/template.types';

interface PageProps {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ 
    page?: string;
    sort?: string;
    price?: string;
    style?: string;
    color?: string;
    search?: string;
  }>;
}

export default async function WeddingInvitationsPage({ params, searchParams }: PageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const [subcategory, id] = resolvedParams.slug || [];

  // If there's an ID, it's a detail page (to be implemented later)
  if (id) {
    return <div>Template Detail Page - Coming Soon</div>;
  }

  // Build query parameters
  const queryParams: TemplateQueryParams = {
    category: 'wedding',
    subcategory: subcategory,
    page: parseInt(resolvedSearchParams.page || '1'),
    sortBy: resolvedSearchParams.sort || 'popular',
    filters: {
      priceRange: (resolvedSearchParams.price as 'free' | 'premium' | 'all') || 'all',
      style: resolvedSearchParams.style?.split(',').filter(Boolean),
      color: resolvedSearchParams.color as string,
    },
    search: resolvedSearchParams.search
  };

  // Fetch templates
  const response = await templateService.getTemplates(queryParams);

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-white">
        <div className="max-w-8xl mx-auto px-4 py-5">
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {subcategory 
                  ? `${subcategory.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} Wedding Invitations`
                  : 'Wedding Invitations'}
              </h1>
              <p className="mt-2 text-gray-600">
               Beautiful invitations anyone can create
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-8xl mx-auto px-4 py-5">
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-lg p-2">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Filters</h2>
              <TemplateFilters 
                filters={response.filters}
                currentFilters={{
                  subcategory: subcategory,
                  price: resolvedSearchParams.price,
                  style: resolvedSearchParams.style,
                  color: resolvedSearchParams.color,
                  sort: resolvedSearchParams.sort,
                }}
              />
            </div>
          </aside>

          {/* Templates Grid */}
          <main className="flex-1">
            <Suspense fallback={<div>Loading templates...</div>}>
              <TemplateGrid templates={response.data} />
            </Suspense>

            {/* Pagination */}
            {response.pagination.totalPages > 1 && (
              <div className="mt-12">
                <TemplatePagination 
                  currentPage={response.pagination.page}
                  totalPages={response.pagination.totalPages}
                  hasNext={response.pagination.hasNext}
                  hasPrev={response.pagination.hasPrev}
                />
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}