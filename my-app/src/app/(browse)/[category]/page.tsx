// src/app/(browse)/[category]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryBySlug } from '@/lib/data/categories';

interface CategoryPageProps {
  params: Promise<{
    category: string; // invitations, cards, announcements
  }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  
  // Get category data
  const categoryData = getCategoryBySlug(category);
  if (!categoryData) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {categoryData.name}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {categoryData.description}
        </p>
      </div>

      {/* Subcategories Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoryData.subcategories.map((subcategory) => {
          const totalTemplates = subcategory.themes.reduce((sum, theme) => sum + theme.templateCount, 0);
          
          return (
            <Link
              key={subcategory.slug}
              href={`/${category}/${subcategory.slug}`}
              className="group block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-blue-300"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">
                  {subcategory.name}
                </h2>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {totalTemplates} templates
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                {subcategory.description}
              </p>
              
              {/* Themes preview */}
              <div className="flex flex-wrap gap-2">
                {subcategory.themes.slice(0, 3).map((theme) => (
                  <span key={theme.slug} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">
                    {theme.name}
                  </span>
                ))}
                {subcategory.themes.length > 3 && (
                  <span className="text-xs text-gray-500">+{subcategory.themes.length - 3} more</span>
                )}
              </div>
              
              <div className="mt-4 text-blue-600 text-sm font-medium group-hover:text-blue-700">
                Explore {subcategory.name} →
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}