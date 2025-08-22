"use client"

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, ChevronRight, Star, Heart, Clock, Users, Sparkles, Gift, Cake, Baby, PartyPopper, GraduationCap, Calendar } from 'lucide-react'

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')

  const popularCategories = [
    { name: 'Wedding', icon: Heart, color: 'bg-pink-100 text-pink-600', href: '/invitations/wedding' },
    { name: 'Birthday', icon: Cake, color: 'bg-purple-100 text-purple-600', href: '/invitations/birthday' },
    { name: 'Baby Shower', icon: Baby, color: 'bg-blue-100 text-blue-600', href: '/invitations/baby-shower' },
    { name: 'Party', icon: PartyPopper, color: 'bg-yellow-100 text-yellow-600', href: '/invitations/party' },
    { name: 'Graduation', icon: GraduationCap, color: 'bg-green-100 text-green-600', href: '/invitations/graduation' },
    { name: 'Holiday', icon: Gift, color: 'bg-red-100 text-red-600', href: '/invitations/holiday' },
  ]

  const featuredTemplates = [
    { id: 1, title: 'Elegant Wedding', category: 'Wedding', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400', premium: true },
    { id: 2, title: 'Kids Birthday Fun', category: 'Birthday', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400', premium: false },
    { id: 3, title: 'Baby Boy Shower', category: 'Baby', image: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=400', premium: false },
    { id: 4, title: 'Christmas Party', category: 'Holiday', image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=400', premium: true },
    { id: 5, title: 'Graduation Celebration', category: 'Graduation', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400', premium: false },
    { id: 6, title: 'Summer BBQ', category: 'Party', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400', premium: false },
  ]

  const occasions = [
    { title: 'Wedding Invitations', count: '2,500+ designs', image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600', href: '/invitations/wedding' },
    { title: 'Birthday Invitations', count: '3,000+ designs', image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=600', href: '/invitations/birthday' },
    { title: 'Baby Shower', count: '1,200+ designs', image: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=600', href: '/invitations/baby-shower' },
    { title: 'Greeting Cards', count: '5,000+ designs', image: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=600', href: '/cards' },
  ]

  const features = [
    { icon: Sparkles, title: 'Free Customization', description: 'Personalize any template with your text, colors, and photos' },
    { icon: Clock, title: 'Instant Download', description: 'Get your design immediately after customization' },
    { icon: Users, title: 'Loved by Millions', description: 'Join over 10 million happy customers worldwide' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-50 opacity-60"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-12 md:py-20">
          <div className="text-center">
            <h1 className="text-2xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Create Beautiful Cards
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Choose from thousands of customizable templates for every occasion. Free to personalize and download instantly.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for invitations, cards, or occasions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 pr-12 text-lg rounded-full border-2 border-gray-200 focus:border-purple-500 focus:outline-none shadow-lg"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Categories */}
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 max-w-4xl mx-auto">
              {popularCategories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="flex flex-col items-center p-4 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 bg-white"
                >
                  <div className={`p-3 rounded-full ${category.color} mb-2`}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{category.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Templates Carousel */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Templates</h2>
            <Link href="/templates" className="flex items-center text-purple-600 hover:text-purple-700 font-medium">
              View All <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredTemplates.map((template) => (
              <div key={template.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                  <div className="aspect-[3/4] relative">
                    <Image
                      src={template.image}
                      alt={template.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {template.premium && (
                      <div className="absolute top-2 right-2 bg-yellow-400 text-xs font-bold px-2 py-1 rounded">
                        PREMIUM
                      </div>
                    )}
                  </div>
                  <div className="p-3 bg-white">
                    <h3 className="font-medium text-sm text-gray-900 truncate">{template.title}</h3>
                    <p className="text-xs text-gray-500">{template.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Occasion */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-900">
            Browse by Occasion
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {occasions.map((occasion) => (
              <Link
                key={occasion.title}
                href={occasion.href}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src={occasion.image}
                    alt={occasion.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{occasion.title}</h3>
                    <p className="text-sm opacity-90">{occasion.count}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex p-4 bg-purple-100 rounded-full mb-4">
                  <feature.icon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-900">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "Amazing templates and so easy to customize! Saved me hours of work for my wedding invitations."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <p className="font-medium text-gray-900">Sarah Johnson</p>
                    <p className="text-sm text-gray-500">Wedding Guest</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-purple-600 to-pink-300">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Start Creating Your Perfect Invitation Today
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join millions of happy customers. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/templates"
              className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-shadow"
            >
              Browse Templates
            </Link>
            <Link
              href="/upload"
              className="bg-purple-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-800 transition-colors"
            >
              Upload Your Own
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              <span>Updated daily</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-2" />
              <span>10M+ users</span>
            </div>
            <div className="flex items-center">
              <Sparkles className="w-4 h-4 mr-2" />
              <span>50K+ templates</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}