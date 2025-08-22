'use client';

import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

interface EnhancedBreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function EnhancedBreadcrumb({ items, className = '' }: EnhancedBreadcrumbProps) {
  return (
    <nav className={`flex items-center space-x-2 text-sm ${className}`} aria-label="Breadcrumb">
      {/* Home Icon */}
      <Link 
        href="/" 
        className="flex items-center justify-center w-8 h-8 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
        aria-label="Home"
      >
        <Home className="w-4 h-4" />
      </Link>
      
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <ChevronRight className="w-4 h-4 text-gray-300" />
          
          {item.href && !item.isActive ? (
            <Link 
              href={item.href}
              className="text-gray-600 hover:text-purple-600 hover:bg-purple-50 px-2 py-1 rounded-md transition-all font-medium"
            >
              {item.label}
            </Link>
          ) : (
            <span className={`px-2 py-1 rounded-md ${
              item.isActive 
                ? 'text-gray-900 font-semibold bg-gray-100' 
                : 'text-gray-500'
            }`}>
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}