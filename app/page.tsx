'use client';

import React from 'react';
import { DocumentProvider, useDocument } from '@/context/DocumentContext';
import { ToastProvider } from '@/components/ui/Toast';
import { HeaderNav } from '@/components/layout/HeaderNav';
import { LeftRailWizard } from '@/components/wizard/LeftRailWizard';
import { A4DocumentCanvas } from '@/components/document/A4DocumentCanvas';
import { EStampTerminalModal } from '@/components/modals/EStampTerminalModal';
import { EsignOtpModal } from '@/components/modals/EsignOtpModal';
import { DedicatedEconomicsPage } from '@/components/economics/DedicatedEconomicsPage';
import { LandingPage } from '@/components/landing/LandingPage';
import { AuthModal } from '@/components/auth/AuthModal';
import { VerifyUinModal } from '@/components/landing/VerifyUinModal';
import { ExecutionCelebrationModal } from '@/components/modals/ExecutionCelebrationModal';
import { ExternalLink } from 'lucide-react';

function LegalTechPlatformApp() {
  const { mainView, activeStep } = useDocument();

  // 1. If in Landing Mode, render the high-converting Landing Page
  if (mainView === 'LANDING') {
    return <LandingPage />;
  }

  // 2. If in Studio / Economics Mode, render the Workspace layout
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#F4F5F7] text-slate-900 flex flex-col font-sans selection:bg-emerald-700 selection:text-white">
      {/* Top Navbar */}
      <HeaderNav />

      {/* Dynamic View Logic */}
      {mainView === 'ECONOMICS' ? (
        /* Dedicated Unit Economics Dashboard */
        <main className="flex-1 w-full h-[calc(100vh-86px)] overflow-y-auto">
          <DedicatedEconomicsPage />
        </main>
      ) : activeStep <= 3 ? (
        /* PHASE 1: FOCUSED FULL-PAGE DATA COLLECTION WIZARD (Seamless full page) */
        <main className="flex-1 w-full h-[calc(100vh-86px)] overflow-hidden flex flex-col bg-white animate-in fade-in duration-200">
          <LeftRailWizard isFullWidthDrafting={true} />
        </main>
      ) : (
        /* PHASE 2: COMPOSED DOCUMENT REVIEW & ESIGN STUDIO */
        <main className="flex-1 w-full h-[calc(100vh-86px)] px-3 py-1.5 grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch overflow-hidden animate-in fade-in duration-300">
          {/* Left Operations Rail */}
          <section className="lg:col-span-5 h-full overflow-hidden flex flex-col">
            <LeftRailWizard isFullWidthDrafting={false} />
          </section>

          {/* Right A4 Document Canvas */}
          <section className="lg:col-span-7 h-full overflow-hidden flex flex-col">
            <A4DocumentCanvas />
          </section>
        </main>
      )}

      {/* Footer Branding Bar */}
      <footer className="h-6 bg-white border-t border-slate-200/90 px-4 flex items-center justify-between text-[11px] text-slate-500 font-sans shrink-0 z-30">
        <div className="flex items-center gap-2 font-medium">
          <span className="font-semibold text-slate-800">mudrank.in</span>
          <span>•</span>
          <span>Digital e-Stamping & UIDAI Aadhaar eSign Platform</span>
        </div>

        <div className="flex items-center gap-1.5 font-medium">
          <span>Powered & Developed by</span>
          <a
            href="https://snab.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-emerald-800 hover:text-emerald-700 hover:underline flex items-center gap-0.5 transition-colors"
          >
            SNAB Innovations <ExternalLink className="w-2.5 h-2.5 ml-0.5 inline-block" />
          </a>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <EStampTerminalModal />
      <EsignOtpModal />
      <AuthModal />
      <VerifyUinModal />
      <ExecutionCelebrationModal />
    </div>
  );
}

export default function Home() {
  return (
    <ToastProvider>
      <DocumentProvider>
        <LegalTechPlatformApp />
      </DocumentProvider>
    </ToastProvider>
  );
}
