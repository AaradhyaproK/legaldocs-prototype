'use client';

import React, { useState } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { 
  ShieldCheck, ArrowRight, Sparkles, QrCode, 
  User, CheckCircle2, TrendingUp, LayoutDashboard, LogIn, Menu, X
} from 'lucide-react';

export function LandingNavbar() {
  const { 
    setMainView, 
    setIsAuthModalOpen, 
    setIsVerifyModalOpen, 
    userProfile,
    startDrafting 
  } = useDocument();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-3 sm:px-8 py-2.5 transition-all">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <div 
          onClick={() => {
            setMainView('LANDING');
            setIsMobileMenuOpen(false);
          }}
          className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none group"
        >
          <img 
            src="/logo-mudranka.svg" 
            alt="mudrank.in Logo" 
            className="h-8 sm:h-9 w-auto max-w-[120px] sm:max-w-[140px] object-contain transition-transform group-hover:scale-105"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm sm:text-base tracking-tight text-slate-900">
                mudrank<span className="text-emerald-700 font-serif italic text-sm sm:text-base">.in</span>
              </span>
            </div>
            <div className="text-[9px] sm:text-[10px] text-slate-500 font-medium hidden sm:block">
              State e-Stamping & UIDAI Aadhaar eSign
            </div>
          </div>
        </div>

        {/* Center Nav Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
          <a href="#templates" className="hover:text-emerald-800 transition-colors">
            Templates
          </a>
          <a href="#how-it-works" className="hover:text-emerald-800 transition-colors">
            How it Works
          </a>
          <a href="#state-coverage" className="hover:text-emerald-800 transition-colors">
            State Coverage
          </a>
          <a href="#pricing-calculator" className="hover:text-emerald-800 transition-colors">
            Pricing & Savings
          </a>
          <button
            type="button"
            onClick={() => setMainView('ECONOMICS')}
            className="flex items-center gap-1 hover:text-emerald-800 transition-colors cursor-pointer"
          >
            <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
            Unit Economics
          </button>
        </nav>

        {/* Right CTA Actions (Desktop & Mobile) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Ghost UIN Verify Button (Desktop) */}
          <button
            type="button"
            onClick={() => setIsVerifyModalOpen(true)}
            title="Verify Certificate UIN"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:text-emerald-800 hover:bg-emerald-50/70 border border-slate-200 transition-all cursor-pointer"
          >
            <QrCode className="w-3.5 h-3.5 text-emerald-700" />
            <span>Verify UIN</span>
          </button>

          {/* Auth Button */}
          {userProfile.isAuthenticated ? (
            <button
              type="button"
              onClick={() => setMainView('WORKSPACE')}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 bg-emerald-100/90 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-700" />
              <span className="hidden xs:inline">Studio</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-slate-700 hover:text-slate-900 text-xs font-bold rounded-xl hover:bg-slate-100 transition-all cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden xs:inline">Sign In</span>
            </button>
          )}

          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => startDrafting('RENTAL_AGREEMENT')}
            className="flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-300 hidden sm:inline" />
            <span>Draft</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors ml-0.5"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden pt-3 pb-4 border-t border-slate-200 mt-2.5 space-y-2 animate-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col space-y-1 text-xs font-semibold text-slate-700">
            <a 
              href="#templates" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-emerald-800 transition-colors"
            >
              Document Templates
            </a>
            <a 
              href="#how-it-works" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-emerald-800 transition-colors"
            >
              How it Works (3 Steps)
            </a>
            <a 
              href="#state-coverage" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-emerald-800 transition-colors"
            >
              State Duty Coverage
            </a>
            <a 
              href="#pricing-calculator" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-emerald-800 transition-colors"
            >
              ROI & Cost Savings
            </a>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setMainView('ECONOMICS');
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-emerald-800 text-left transition-colors cursor-pointer"
            >
              <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
              Unit Economics Dashboard
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsVerifyModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-50 text-emerald-900 font-bold border border-emerald-200 transition-colors text-left cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5 text-emerald-700" />
              Verify Certificate UIN
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
