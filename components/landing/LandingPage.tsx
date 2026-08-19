'use client';

import React from 'react';
import { LandingNavbar } from './LandingNavbar';
import { HeroSection } from './HeroSection';
import { TrustTicker } from './TrustTicker';
import { BentoFeatures } from './BentoFeatures';
import { ComparisonSection } from './ComparisonSection';
import { RoiCalculator } from './RoiCalculator';
import { StateCoverageSection } from './StateCoverageSection';
import { FaqSection } from './FaqSection';
import { LandingFooter } from './LandingFooter';
import { VerifyUinModal } from './VerifyUinModal';
import { AuthModal } from '../auth/AuthModal';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-700 selection:text-white flex flex-col">
      {/* Sticky Header */}
      <LandingNavbar />

      {/* Main Content */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Trust & Compliance Marquee */}
        <TrustTicker />

        {/* 3. Bento Box Feature Grid */}
        <BentoFeatures />

        {/* 4. Comparison: Old Broker vs Mudrank */}
        <ComparisonSection />

        {/* 5. ROI / Cost Calculator */}
        <RoiCalculator />

        {/* 6. Pan-India State Coverage */}
        <StateCoverageSection />

        {/* 7. FAQ Accordion */}
        <FaqSection />
      </main>

      {/* High-Impact Footer */}
      <LandingFooter />

      {/* Modals */}
      <VerifyUinModal />
      <AuthModal />
    </div>
  );
}
