import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Heart, 
  Crown, 
  Download, 
  Palette, 
  Share2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { templateService } from '@/lib/services/templateService';
import { Template } from '@/lib/types/template.types';

interface TemplatePreviewPageProps {
  params: Promise<{ 
    subcategory: string;
    id: string;
  }>;
}

/**
 * Template Preview Page
 * Displays a full template preview with details and customization options
 * Route: /invitations/wedding/[subcategory]/[id]
 */
export default async function TemplatePreviewPage({ params }: TemplatePreviewPageProps) {
  const resolvedParams = await params;
  const { subcategory, id } = resolvedParams;
  
  // Fetch the specific template
  const template = await templateService.getTemplateById(id);
  
  if (!template) {
    notFound();
  }

  // Fetch related templates from same subcategory
  const relatedTemplatesResponse = await templateService.getTemplates({
    category: 'wedding',
    subcategory: template.subcategory,
    limit: 8
  });
  
  const relatedTemplates = relatedTemplatesResponse.data.filter(t => t.id !== template.id);

  /**
   * Format template price for display
   */
  const formatPrice = (price: number) => {
    return price === 0 ? 'Free' : `$${price.toFixed(2)}`;
  };

  return (
    <div className="min-h-screen bg-white">
      
      {/* Header with Navigation */}
      <header className=" border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-3 py-4">
          <div className="flex items-center justify-between">
            
            {/* Back Navigation */}
            {/* <Link
              href={`/invitations/wedding/${subcategory}`}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={18} />
              <span className="hidden sm:inline">Back to {subcategory.replace('-', ' ')} templates</span>
              <span className="sm:hidden">Back</span>
            </Link> */}

            {/* Page Actions */}
            <div className="flex items-center gap-2">
              
              {/* Share Button */}
              <button
                className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
                aria-label="Share template"
              >
                <Share2 size={18} />
              </button>

              {/* Like Button */}
              <button
                className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
                aria-label="Add to favorites"
              >
                <Heart size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl ml-auto px-3 py-6">
        
        {/* Breadcrumb */}
        <nav className="mb-6" aria-label="Breadcrumb">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Link href="/invitations/wedding" className="hover:text-gray-700">
              Wedding Invitations
            </Link>
            <span>/</span>
            <Link 
              href={`/invitations/wedding/${subcategory}`}
              className="hover:text-gray-700 capitalize"
            >
              {subcategory.replace('-', ' ')}
            </Link>
            <span>/</span>
            <span className="text-gray-900">{template.title}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Template Preview Section */}
          <div className="space-y-4">
            
            {/* Main Template Image */}
            <div className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden shadow-lg">
              
              {/* Premium Badge */}
              {template.isPremium && (
                <div className="absolute top-4 left-4 z-10">
                  <div className="bg-white rounded-full p-2 shadow-md">
                    <Crown size={18} className="text-yellow-600 fill-yellow-600" />
                  </div>
                </div>
              )}

              {/* Template Image */}
              <Image
                src={template.images[0] || template.thumbnail}
                alt={template.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          {/* Template Details Section */}
          <div className="space-y-6">
            
            {/* Template Title and Category */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {template.title}
              </h1>
              <p className="text-gray-600 capitalize">
                {template.category} • {template.subcategory?.replace('-', ' ')} style
              </p>
            </div>

            {/* Pricing */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {formatPrice(template.price)}
                    {template.originalPrice && (
                      <span className="text-lg text-gray-500 line-through ml-2">
                        ${template.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  {template.isPremium ? (
                    <p className="text-sm text-gray-600">One-time purchase • Commercial license</p>
                  ) : (
                    <p className="text-sm text-green-600">Free template • Personal & commercial use</p>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              
              {/* Primary Customize Button */}
              <Link
                href={`/editor/${template.id}`}
                className="w-full bg-teal-600 text-white py-2 px-4 rounded-full flex items-center justify-center gap-3"
              >
                {/* <Palette size={20} /> */}
                Customize

              </Link>

            </div>

            {/* Template Description */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">About This Template</h2>
              <p className="text-gray-700 leading-relaxed">
                {template.description}
              </p>
            </div>

            {/* Template Specifications */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Template Details</h2>
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-600">Size</dt>
                    <dd className="text-sm text-gray-900">
                      {template.size.width}" × {template.size.height}" ({template.size.unit})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-600">Orientation</dt>
                    <dd className="text-sm text-gray-900 capitalize">{template.orientation}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-600">Style</dt>
                    <dd className="text-sm text-gray-900">{template.style}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-600">Format</dt>
                    <dd className="text-sm text-gray-900">PDF, PNG, JPG</dd>
                  </div>
                </div>
              </div>
            </div>

            {/* Color Palette */}
            {template.colors.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Colors Used</h2>
                <div className="flex gap-3">
                  {template.colors.slice(0, 6).map((color, index) => (
                    <div key={index} className="text-center">
                      <div
                        className="w-8 h-8 rounded-full border-2 border-gray-200 mb-1"
                        style={{ 
                          backgroundColor: 
                            color.toLowerCase() === 'gold' ? '#FFD700' :
                            color.toLowerCase() === 'navy' ? '#000080' :
                            color.toLowerCase() === 'burgundy' ? '#800020' :
                            color.toLowerCase() === 'sage green' ? '#87A96B' :
                            color.toLowerCase() === 'dusty blue' ? '#6B7BA0' :
                            color.toLowerCase() === 'rose gold' ? '#B76E79' :
                            '#CCCCCC'
                        }}
                      />
                      <span className="text-xs text-gray-600">{color}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Template Tags */}
            {template.tags.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Keywords</h2>
                <div className="flex flex-wrap gap-2">
                  {template.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Templates Section */}
        {relatedTemplates.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                More {subcategory.replace('-', ' ')} templates
              </h2>
              <Link 
                href={`/invitations/wedding/${subcategory}`}
                className="text-gray-600 hover:text-gray-900 text-sm font-medium"
              >
                View all →
              </Link>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {relatedTemplates.slice(0, 4).map((relatedTemplate) => (
                <Link
                  key={relatedTemplate.id}
                  href={`/invitations/wedding/${relatedTemplate.subcategory}/${relatedTemplate.id}`}
                  className="group"
                >
                  <div className="aspect-[3/4] relative bg-gray-100 rounded-md overflow-hidden mb-2">
                    {relatedTemplate.isPremium && (
                      <div className="absolute top-2 left-2 z-10">
                        <div className="bg-white rounded-full p-1">
                          <Crown size={12} className="text-yellow-600 fill-yellow-600" />
                        </div>
                      </div>
                    )}
                    <Image
                      src={relatedTemplate.thumbnail}
                      alt={relatedTemplate.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {relatedTemplate.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}