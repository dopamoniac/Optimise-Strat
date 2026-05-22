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
import VideoTestimonialsSection from './VideoTestimonialsSection';
import WhyChooseSection from './WhyChooseSection';
import SavingsEstimatorSection from './SavingsEstimatorSection';
import BeforeAfterSlider from './BeforeAfterSlider';
import ProcessStepsSection from './ProcessStepsSection';
import ClientLogosSection from './ClientLogosSection';
import EngagementStatsSection from './EngagementStatsSection';
import { LuxurySectionDivider } from '@/components/ui/LuxurySectionDivider';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <TrustBar />
      <LuxurySectionDivider />
      <KeyFiguresSection />
      <PositioningSection />
      <LuxurySectionDivider />
      <ServicesSection />
      <LuxurySectionDivider />
      <MethodPreviewSection />
      <ProcessStepsSection />
      <InternationalPreviewSection />
      <LuxurySectionDivider />
      <TrustCredibilitySection />
      <ClientLogosSection />
      <EngagementStatsSection />
      <ComparisonSection />
      <LuxurySectionDivider />
      <SavingsEstimatorSection />
      <BeforeAfterSlider />
      <LuxurySectionDivider />
      <CaseStudiesPreviewSection />
      <OffersPreviewSection />
      <LuxurySectionDivider />
      <FaqSection />
      <TestimonialsSection />
      <VideoTestimonialsSection />
      <WhyChooseSection />
      <FinalCTASection />
    </main>
  );
}
