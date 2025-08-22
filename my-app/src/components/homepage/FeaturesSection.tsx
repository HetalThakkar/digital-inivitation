'use client';

import { Sparkles, Clock, Users, Download, Palette, Shield } from 'lucide-react';

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

interface FeaturesSectionProps {
  className?: string;
}

export default function FeaturesSection({ className = '' }: FeaturesSectionProps) {
  const features: Feature[] = [
    { 
      icon: Sparkles, 
      title: 'Free Customization', 
      description: 'Personalize any template with your text, colors, and photos. No design skills required.' 
    },
    { 
      icon: Clock, 
      title: 'Instant Download', 
      description: 'Get your design immediately after customization in high-resolution formats.' 
    },
    { 
      icon: Users, 
      title: 'Loved by Millions', 
      description: 'Join over 10 million happy customers worldwide who trust our platform.' 
    },
  ];

  return (
    <section className={`py-12 md:py-16 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">
            Why Choose GreetingsIsland?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to create stunning invitations and cards, from templates to tools
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex p-4 bg-purple-100 rounded-full mb-6 group-hover:bg-purple-200 transition-colors">
                <feature.icon className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900 group-hover:text-purple-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
        
        {/* Additional feature highlights */}
        <div className="mt-16 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <Download className="w-6 h-6 text-purple-600 mb-2" />
              <span className="text-2xl font-bold text-gray-900">5M+</span>
              <span className="text-sm text-gray-600">Downloads</span>
            </div>
            <div className="flex flex-col items-center">
              <Palette className="w-6 h-6 text-purple-600 mb-2" />
              <span className="text-2xl font-bold text-gray-900">50K+</span>
              <span className="text-sm text-gray-600">Templates</span>
            </div>
            <div className="flex flex-col items-center">
              <Shield className="w-6 h-6 text-purple-600 mb-2" />
              <span className="text-2xl font-bold text-gray-900">100%</span>
              <span className="text-sm text-gray-600">Secure</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}