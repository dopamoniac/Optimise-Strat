'use client';

import { lazy, Suspense } from 'react';
import HeroSection from './HeroSection';
import TrustBar from './TrustBar';
import KeyFiguresSection from './KeyFiguresSection';
import PositioningSection from './PositioningSection';
import ServicesSection from './ServicesSection';
import { LuxurySectionDivider } from '@/components/ui/LuxurySectionDivider';

const MethodPreviewSection = lazy(() => import('./MethodPreviewSection'));
const ProcessStepsSection = lazy(() => import('./ProcessStepsSection'));
const InternationalPreviewSection = lazy(() => import('./InternationalPreviewSection'));
const TrustCredibilitySection = lazy(() => import('./TrustCredibilitySection'));
const EngagementStatsSection = lazy(() => import('./EngagementStatsSection'));
const ComparisonSection = lazy(() => import('./ComparisonSection'));
const SavingsEstimatorSection = lazy(() => import('./SavingsEstimatorSection'));
const BeforeAfterSlider = lazy(() => import('./BeforeAfterSlider'));
const CaseStudiesPreviewSection = lazy(() => import('./CaseStudiesPreviewSection'));
const OffersPreviewSection = lazy(() => import('./OffersPreviewSection'));
const FaqSection = lazy(() => import('./FaqSection'));
const VideoTestimonialsSection = lazy(() => import('./VideoTestimonialsSection'));
const WhyChooseSection = lazy(() => import('./WhyChooseSection'));
const FinalCTASection = lazy(() => import('./FinalCTASection'));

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
      <Suspense fallback={null}>
        <LuxurySectionDivider />
        <MethodPreviewSection />
        <ProcessStepsSection />
        <InternationalPreviewSection />
        <LuxurySectionDivider />
        <TrustCredibilitySection />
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
        <VideoTestimonialsSection />
        <WhyChooseSection />
        <FinalCTASection />
      </Suspense>
    </main>
  );
}
