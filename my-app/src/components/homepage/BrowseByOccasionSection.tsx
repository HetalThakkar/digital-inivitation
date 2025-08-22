'use client';

import Link from 'next/link';
import Image from 'next/image';

interface Occasion {
  title: string;
  count: string;
  image: string;
  href: string;
  description?: string;
}

interface BrowseByOccasionSectionProps {
  className?: string;
}

export default function BrowseByOccasionSection({ className = '' }: BrowseByOccasionSectionProps) {
  const occasions: Occasion[] = [
    { 
      title: 'Wedding Invitations', 
      count: '2,500+ designs', 
      image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600', 
      href: '/invitations/wedding',
      description: 'Elegant designs for your special day'
    },
    { 
      title: 'Birthday Cards', 
      count: '3,000+ designs', 
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=600', 
      href: '/cards/birthday',
      description: 'Fun and festive birthday celebrations'
    },
    { 
      title: 'Baby Shower', 
      count: '1,200+ designs', 
      image: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=600', 
      href: '/invitations/baby-shower',
      description: 'Sweet designs for welcoming little ones'
    },
    { 
      title: 'Graduation', 
      count: '800+ designs', 
      image: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=600', 
      href: '/announcements/graduation',
      description: 'Celebrate academic achievements'
    },
  ];

  return (
    <section className={`py-12 md:py-16 bg-gray-50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">
            Browse by Occasion
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find the perfect template for any celebration or special moment
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {occasions.map((occasion) => (
            <Link
              key={occasion.title}
              href={occasion.href}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src={occasion.image}
                  alt={occasion.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                
                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-purple-300 transition-colors">
                    {occasion.title}
                  </h3>
                  <p className="text-sm opacity-90 mb-1">{occasion.count}</p>
                  {occasion.description && (
                    <p className="text-xs opacity-75">{occasion.description}</p>
                  )}
                </div>
                
                {/* Hover indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                    <span className="text-white text-xs font-medium">Explore →</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}