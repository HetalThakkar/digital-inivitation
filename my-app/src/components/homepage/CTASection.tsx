'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles, Upload } from 'lucide-react';

interface CTASectionProps {
  className?: string;
}

export default function CTASection({ className = '' }: CTASectionProps) {
  return (
    <section className={`py-16 md:py-20 bg-gradient-to-r from-purple-600 to-pink-600 ${className}`}>
      <div className="max-w-4xl mx-auto text-center px-4">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Start Creating Your Perfect Invitation Today
          </h2>
          <p className="text-xl text-white/90 leading-relaxed">
            Join millions of happy customers. No credit card required. Create stunning designs in minutes.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link
            href="/invitations/wedding"
            className="group inline-flex items-center justify-center bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Browse Templates
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/upload"
            className="group inline-flex items-center justify-center bg-purple-700 text-white px-8 py-4 rounded-full font-semibold hover:bg-purple-800 transition-all hover:-translate-y-0.5"
          >
            <Upload className="w-5 h-5 mr-2" />
            Upload Your Own
          </Link>
        </div>
        
        {/* Quick stats */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-8 text-white/80 text-sm">
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
            Free to start
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
            Instant download
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
            No watermarks
          </div>
        </div>
      </div>
    </section>
  );
}