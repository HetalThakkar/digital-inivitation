'use client';

import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar?: string;
  rating: number;
}

interface TestimonialsSectionProps {
  className?: string;
}

export default function TestimonialsSection({ className = '' }: TestimonialsSectionProps) {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Wedding Planner',
      content: 'Amazing templates and so easy to customize! Saved me hours of work for my clients\' wedding invitations. The quality is outstanding.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b05?w=150'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Event Coordinator',
      content: 'The variety of designs is incredible. I can find the perfect template for any occasion, and the customization options are exactly what I need.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Party Host',
      content: 'Love how professional my invitations look! My guests always ask where I get them made. The free templates are surprisingly high quality.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
    },
  ];

  return (
    <section className={`py-12 md:py-16 bg-purple-50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who create beautiful invitations with our platform
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 lg:p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-purple-600 mb-4 opacity-50" />
              
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-4 flex items-center justify-center text-white font-semibold overflow-hidden">
                  {testimonial.avatar ? (
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    testimonial.name.charAt(0)
                  )}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Trust indicators */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-6 bg-white rounded-full px-8 py-4 shadow-md">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-gray-900">4.9/5</span>
              <span className="text-gray-600 text-sm">rating</span>
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="text-gray-600 text-sm">
              <span className="font-semibold text-gray-900">10,000+</span> reviews
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="text-gray-600 text-sm">
              <span className="font-semibold text-gray-900">2M+</span> happy customers
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}