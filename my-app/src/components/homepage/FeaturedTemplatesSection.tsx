'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Crown, Star, Eye, Sparkles } from 'lucide-react';

interface FeaturedTemplate {
  id: string;
  title: string;
  category: string;
  subcategory?: string;
  image: string;
  premium: boolean;
  slug: string;
  rating?: number;
  downloads?: number;
}

interface FeaturedTemplatesSectionProps {
  className?: string;
}

export default function FeaturedTemplatesSection({ className = '' }: FeaturedTemplatesSectionProps) {
  // Using enhanced template data that matches our new routing structure
  const featuredTemplates: FeaturedTemplate[] = [
    { 
      id: '203-47483', 
      title: 'Golden Minimalism Wedding', 
      category: 'invitations', 
      subcategory: 'wedding',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400', 
      premium: false,
      slug: 'golden-minimalism',
      rating: 4.8,
      downloads: 1247
    },
    { 
      id: '401-78234', 
      title: 'Birthday Blast Fun', 
      category: 'cards', 
      subcategory: 'birthday',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400', 
      premium: false,
      slug: 'birthday-blast',
      rating: 4.6,
      downloads: 892
    },
    { 
      id: '105-23891', 
      title: 'Elegant Floral Wedding', 
      category: 'invitations', 
      subcategory: 'wedding',
      image: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=400', 
      premium: true,
      slug: 'elegant-floral',
      rating: 4.9,
      downloads: 2156
    },
    { 
      id: '402-91245', 
      title: 'Kids Party Special', 
      category: 'cards', 
      subcategory: 'birthday',
      image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=400', 
      premium: true,
      slug: 'kids-party',
      rating: 4.7,
      downloads: 1567
    },
    { 
      id: '501-33456', 
      title: 'Formal Graduation', 
      category: 'announcements', 
      subcategory: 'graduation',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400', 
      premium: false,
      slug: 'graduation-formal',
      rating: 4.5,
      downloads: 634
    },
    { 
      id: '601-77234', 
      title: 'Vintage Save the Date', 
      category: 'save-the-dates', 
      subcategory: 'wedding',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400', 
      premium: true,
      slug: 'vintage-save-date',
      rating: 4.8,
      downloads: 1892
    },
  ];

  return (
    <section className={`py-16 md:py-20 px-4 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Most Popular Templates
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Templates
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most loved templates, handpicked for their stunning design and ease of customization
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          {featuredTemplates.map((template, index) => (
            <Link
              key={template.id}
              href={`/preview/${template.category}/${template.slug}/${template.id}`}
              className="group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
                <div className="aspect-[3/4] relative">
                  <Image
                    src={template.image}
                    alt={template.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  />
                  
                  {/* Premium Badge */}
                  {template.premium && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      PRO
                    </div>
                  )}
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 text-white text-sm font-medium">
                        <Eye className="w-4 h-4" />
                        Quick Preview
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Card Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-sm text-gray-900 truncate group-hover:text-purple-600 transition-colors mb-1">
                    {template.title}
                  </h3>
                  <p className="text-xs text-gray-500 capitalize mb-2">
                    {template.subcategory?.replace('-', ' ')} • {template.category.replace('-', ' ')}
                  </p>
                  
                  {/* Stats */}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span>{template.rating}</span>
                    </div>
                    <span>{template.downloads?.toLocaleString()} downloads</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link 
            href="/invitations/wedding" 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Explore All Templates
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}