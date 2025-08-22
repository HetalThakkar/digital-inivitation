'use client';

import { Calendar, Users, Sparkles, TrendingUp } from 'lucide-react';

interface StatsSectionProps {
  className?: string;
}

export default function StatsSection({ className = '' }: StatsSectionProps) {
  const stats = [
    {
      icon: Calendar,
      label: 'Updated daily',
      description: 'Fresh templates added regularly'
    },
    {
      icon: Users,
      label: '10M+ users',
      description: 'Trusted by millions worldwide'
    },
    {
      icon: Sparkles,
      label: '50K+ templates',
      description: 'Huge variety of designs'
    },
    {
      icon: TrendingUp,
      label: '99% satisfaction',
      description: 'Highly rated by customers'
    }
  ];

  return (
    <section className={`py-12 bg-gray-50 border-t border-gray-100 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="flex flex-col items-center">
                <div className="p-3 bg-white rounded-full shadow-sm group-hover:shadow-md transition-shadow mb-3">
                  <stat.icon className="w-6 h-6 text-purple-600" />
                </div>
                <div className="font-semibold text-gray-900 text-sm md:text-base mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-600 hidden md:block">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}