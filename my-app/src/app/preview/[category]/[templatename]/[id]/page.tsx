// src/app/preview/[category]/[templatename]/[id]/page.tsx
import { ENHANCED_MOCK_TEMPLATES } from '@/lib/data/enhanced-templates';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Crown, Heart, Star, Download, Share2, ArrowLeft } from 'lucide-react';
import EnhancedBreadcrumb from '@/components/layout/EnhancedBreadcrumb';

interface PreviewPageProps {
  params: Promise<{
    category: string;      // invitations, cards, announcements
    templatename: string;  // golden-minimalism, elegant-floral
    id: string;           // 203-47483, 105-23891
  }>;
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { category, templatename, id } = await params;
  
  // Get template data from enhanced templates
  const template = ENHANCED_MOCK_TEMPLATES.find(t => 
    t.id === id && 
    t.category === category && 
    t.slug === templatename
  );
  
  // Validate template exists
  if (!template) {
    notFound();
  }
  
  const editorUrl = `/design/${category}/${templatename}/${id}`;
  const backUrl = `/${template.category}/${template.subcategory}/theme-${template.style}`;
  
  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  // Prepare breadcrumb items
  const breadcrumbItems = [
    {
      label: template.category.charAt(0).toUpperCase() + template.category.slice(1),
      href: `/${template.category}`
    },
    {
      label: (template.subcategory || 'Unknown').charAt(0).toUpperCase() + (template.subcategory || 'Unknown').slice(1),
      href: `/${template.category}/${template.subcategory || 'unknown'}`
    },
    {
      label: (template.style || 'Unknown').charAt(0).toUpperCase() + (template.style || 'Unknown').slice(1),
      href: backUrl
    },
    {
      label: template.title,
      isActive: true
    }
  ];

  return (
    <div className="min-h-screen bg-white">
  

      <div className="max-w-6xl ml-auto px-4 py-8 mt-10">
        {/* Breadcrumb */}
        <EnhancedBreadcrumb items={breadcrumbItems} />
        <div className="grid lg:grid-cols-2 gap-12 items-start mt-2">
         
          {/* Template Preview */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="relative aspect-[3/4] bg-gray-100">
                <Image
                  src={template.thumbnail}
                  alt={template.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                
                {/* Premium Badge */}
                {template.isPremium && (
                  <div className="absolute top-4 left-4">
                    <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      PRO
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Template Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">
                  {template.title}
                </h1>
                {template.isPremium && (
                  <span className="bg-yellow-100 text-yellow-800 text-sm px-3 py-1 rounded-full font-medium">
                    Premium
                  </span>
                )}
                {template.isNew && (
                  <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full font-medium">
                    New
                  </span>
                )}
              </div>
              <p className="text-lg text-gray-600 mb-4">
                {template.description}
              </p>
              
              {/* Stats */}
              {/* <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{template.rating.toFixed(1)}</span>
                  <span>({template.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="w-4 h-4" />
                  <span>{formatNumber(template.downloads)} downloads</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>{formatNumber(template.likes)} likes</span>
                </div>
              </div> */}
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {template.tags.map((tag) => (
                  <span key={tag} className="bg-blue-50 text-blue-600 text-sm px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Template Details */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">Template Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium capitalize">{template.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Subcategory:</span>
                  <span className="font-medium capitalize">{(template.subcategory || 'Unknown').replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Style:</span>
                  <span className="font-medium capitalize">{template.style}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Orientation:</span>
                  <span className="font-medium capitalize">{template.orientation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Size:</span>
                  <span className="font-medium">{template.size.width}" × {template.size.height}"</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Colors:</span>
                  <div className="flex gap-1">
                    {template.colors.slice(0, 5).map((color, index) => (
                      <div
                        key={index}
                        className="w-4 h-4 rounded-full border border-gray-200"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                    {template.colors.length > 5 && (
                      <span className="text-xs text-gray-400 ml-1">
                        +{template.colors.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <Link href={editorUrl} className="block">
                <button className="w-full bg-gradient-to-r from-purple-600 to-pink-700 text-white py-2 px-4 rounded-xl hover:from-blue-700">
                  Customize
                </button>
              </Link>
              
              {/* <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="w-4 h-4" />
                  Download Preview
                </button>
                <button className="flex items-center justify-center gap-2 border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share Template
                </button>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}