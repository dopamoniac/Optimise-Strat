'use client';

import HeroSection from './HeroSection';
import TrustBar from './TrustBar';
import KeyFiguresSection from './KeyFiguresSection';
import PositioningSection from './PositioningSection';
import ServicesSection from './ServicesSection';
import MethodPreviewSection from './MethodPreviewSection';
import InternationalPreviewSection from './InternationalPreviewSection';
import TrustCredibilitySection from './TrustCredibilitySection';
import ComparisonSection from './ComparisonSection';
import CaseStudiesPreviewSection from './CaseStudiesPreviewSection';
import OffersPreviewSection from './OffersPreviewSection';
import FaqSection from './FaqSection';
import TestimonialsSection from './TestimonialsSection';
import FinalCTASection from './FinalCTASection';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <TrustBar />
      <KeyFiguresSection />
      <PositioningSection />
      <ServicesSection />
      <MethodPreviewSection />
      <InternationalPreviewSection />
      <TrustCredibilitySection />
      <ComparisonSection />
      <CaseStudiesPreviewSection />
      <OffersPreviewSection />
      <FaqSection />
      <TestimonialsSection />
      <FinalCTASection />
    </main>
  );
}
