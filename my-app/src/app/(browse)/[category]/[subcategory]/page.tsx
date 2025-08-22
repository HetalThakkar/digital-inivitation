// src/app/(browse)/[category]/[subcategory]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSubcategory } from '@/lib/data/categories';

interface SubcategoryPageProps {
  params: Promise<{
    category: string;    // invitations, cards, announcements
    subcategory: string; // wedding, birthday, baby-shower
  }>;
}

export default async function SubcategoryPage({ params }: SubcategoryPageProps) {
  const { category, subcategory } = await params;
  
  // Get subcategory data
  const subcategoryData = getSubcategory(category, subcategory);
  if (!subcategoryData) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <Link href={`/${category}`} className="text-blue-600 hover:text-blue-800">
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </Link>
        <span className="mx-2 text-gray-500">/</span>
        <span className="text-gray-900 font-medium">{subcategoryData.name}</span>
      </nav>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {subcategoryData.name} {category.charAt(0).toUpperCase() + category.slice(1)}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {subcategoryData.description}
        </p>
      </div>

      {/* Themes Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subcategoryData.themes.map((theme) => (
          <Link
            key={theme.slug}
            href={`/${category}/${subcategory}/${theme.slug}`}
            className="group block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-blue-300"
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">
                {theme.name}
              </h2>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {theme.templateCount} templates
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              {theme.description}
            </p>
            
            {/* Status indicator */}
            <div className="flex items-center justify-between">
              <div className="text-blue-600 text-sm font-medium group-hover:text-blue-700">
                Browse Templates →
              </div>
              {theme.templateCount === 0 && (
                <span className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded">
                  Coming Soon
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>

      {/* No themes message */}
      {subcategoryData.themes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No themes available for this subcategory yet.</p>
        </div>
      )}
    </div>
  );
}