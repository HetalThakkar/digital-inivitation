// src/app/page.tsx
import HeroSection from '@/components/homepage/HeroSection';
import FeaturedTemplatesSection from '@/components/homepage/FeaturedTemplatesSection';
import BrowseByOccasionSection from '@/components/homepage/BrowseByOccasionSection';
import FeaturesSection from '@/components/homepage/FeaturesSection';
import TestimonialsSection from '@/components/homepage/TestimonialsSection';
import CTASection from '@/components/homepage/CTASection';
import StatsSection from '@/components/homepage/StatsSection';
import EnhancedHeader from '@/components/layout/EnhancedHeader';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <EnhancedHeader />
      <main className="flex-1">
        <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-white">
          <HeroSection />
          <FeaturedTemplatesSection />
          <BrowseByOccasionSection />
          <FeaturesSection />
          <TestimonialsSection />
          <CTASection />
          <StatsSection />
        </div>
      </main>
    </div>
  );
}