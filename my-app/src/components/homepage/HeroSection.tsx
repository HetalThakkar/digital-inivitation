'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Heart, Cake, Baby, PartyPopper, GraduationCap, Gift, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const popularCategories = [
    { name: 'Wedding', icon: Heart, color: 'bg-pink-100 text-pink-600', href: '/invitations/wedding' },
    { name: 'Birthday', icon: Cake, color: 'bg-purple-100 text-purple-600', href: '/cards/birthday' },
    { name: 'Baby Shower', icon: Baby, color: 'bg-blue-100 text-blue-600', href: '/invitations/baby-shower' },
    { name: 'Party', icon: PartyPopper, color: 'bg-yellow-100 text-yellow-600', href: '/invitations/party' },
    { name: 'Graduation', icon: GraduationCap, color: 'bg-green-100 text-green-600', href: '/announcements/graduation' },
    { name: 'Holiday', icon: Gift, color: 'bg-red-100 text-red-600', href: '/cards/holiday' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results page
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <section className={`relative overflow-hidden ${className}`}>
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-50 opacity-60"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-purple-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-pink-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
      <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-200 rounded-full opacity-20 animate-pulse delay-2000"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">10,000+ Templates Available</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-800 bg-clip-text text-transparent leading-tight">
            Create Beautiful Cards & Invitations
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
            Choose from thousands of customizable templates for every occasion. 
            <span className="font-semibold text-purple-600"> Free to personalize</span> and download instantly.
          </p>

          {/* Enhanced Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search for invitations, cards, or occasions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-8 py-5 pr-16 text-lg rounded-2xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none shadow-xl group-hover:shadow-2xl transition-all duration-300 bg-white/90 backdrop-blur-sm"
              />
              <button 
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Enhanced Quick Categories */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {popularCategories.map((category, index) => (
              <Link
                key={category.name}
                href={category.href}
                className="group flex flex-col items-center p-4 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white/80 backdrop-blur-sm border border-white/50 hover:border-purple-200"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`p-4 rounded-2xl ${category.color} mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <category.icon className="w-7 h-7" />
                </div>
                <span className="text-sm font-semibold text-gray-700 group-hover:text-purple-600 transition-colors">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
          
          {/* Trust indicators */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Free to customize</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Instant download</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Premium quality</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}