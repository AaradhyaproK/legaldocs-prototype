'use client';

import React from 'react';
import { useDocument } from '@/context/DocumentContext';
import { 
  ShieldCheck, RotateCcw, Download, Sparkles, 
  FileText, Building2, Lock, Stamp, ArrowUpRight,
  TrendingUp, LayoutDashboard, LogOut 
} from 'lucide-react';

export function HeaderNav() {
  const { 
    document, 
    mainView,
    setMainView,
    resetDocument, 
    downloadSealedPdf, 
    isGeneratingPdf,
    setIsStampingModalOpen,
    logoutSimulated,
  } = useDocument();

  const getStatusBadge = () => {
    switch (document.status) {
      case 'COMPLETED':
        return {
          label: 'Executed & Sealed',
          style: 'bg-emerald-50 text-emerald-800 border-emerald-300',
          pulse: 'bg-emerald-600',
        };
      case 'PARTIALLY_SIGNED':
        return {
          label: `${document.parties.filter(p => p.isSigned).length}/${document.parties.length} Signed`,
          style: 'bg-amber-50 text-amber-800 border-amber-300',
          pulse: 'bg-amber-600',
        };
      case 'STAMPED':
        return {
          label: 'e-Stamped (Pending eSigns)',
          style: 'bg-teal-50 text-teal-800 border-teal-300',
          pulse: 'bg-teal-600',
        };
      default:
        return {
          label: 'Drafting in Progress',
          style: 'bg-slate-100 text-slate-600 border-slate-200',
          pulse: 'bg-slate-400',
        };
    }
  };

  const status = getStatusBadge();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3 sm:px-6 py-2 shadow-xs">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-3">
        {/* Brand & Studio/Economics Toggle */}
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setMainView('LANDING')}
            title="Go to Mudrank.in Homepage"
            className="flex items-center gap-2 cursor-pointer group select-none transition-transform active:scale-95"
          >
            <img 
              src="/logo-mudranka.svg" 
              alt="mudrank.in Logo" 
              className="h-8 w-auto max-w-[120px] object-contain group-hover:opacity-90 transition-opacity"
            />
            <div>
              <span className="font-extrabold text-sm tracking-tight text-slate-900 group-hover:text-emerald-800 transition-colors">
                mudrank<span className="text-emerald-700 font-serif italic text-sm">.in</span>
              </span>
            </div>
          </div>

          {/* View Navigation Tabs */}
          <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-xl border border-slate-200 ml-1 text-xs">
            <button
              type="button"
              onClick={() => setMainView('WORKSPACE')}
              title="Document Studio & Live eSign Workspace"
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                mainView === 'WORKSPACE'
                  ? 'bg-white text-emerald-900 shadow-xs ring-1 ring-slate-200 font-bold'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard className="w-3 h-3 text-emerald-700" />
              <span>Studio</span>
            </button>

            <button
              type="button"
              onClick={() => setMainView('ECONOMICS')}
              title="Unit Economics & Profitability Dashboard"
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                mainView === 'ECONOMICS'
                  ? 'bg-white text-emerald-900 shadow-xs ring-1 ring-slate-200 font-bold'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <TrendingUp className="w-3 h-3 text-emerald-700" />
              <span>Economics</span>
            </button>
          </div>
        </div>

        {/* Minimal Compact Status Bar */}
        <div className="hidden md:flex items-center gap-2 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-200 text-[10px]">
          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full font-bold border ${status.style}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${status.pulse} inline-block animate-pulse`} />
            <span>{status.label}</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400 font-mono">
            <span>Ref:</span>
            <span className="text-slate-700 font-bold">{document.id}</span>
          </div>
        </div>

        {/* Action Header Buttons - Sleek Executive UI */}
        <div className="flex items-center gap-1.5">
          {!document.estamp && (
            <button
              type="button"
              onClick={() => setIsStampingModalOpen(true)}
              className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer"
            >
              <Stamp className="w-3 h-3" />
              <span>Procure e-Stamp (₹{document.stampDutyAmount || 100})</span>
            </button>
          )}

          <button
            type="button"
            disabled={isGeneratingPdf}
            onClick={downloadSealedPdf}
            title="Download Full Multi-Page Sealed PDF"
            className="flex items-center gap-1 px-2.5 py-1.5 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold border border-slate-300 shadow-xs transition-all cursor-pointer"
          >
            <Download className="w-3 h-3 text-slate-600" />
            <span className="hidden sm:inline">{isGeneratingPdf ? 'Compiling...' : 'PDF'}</span>
          </button>

          <button
            type="button"
            onClick={resetDocument}
            title="Reset to New Clean Draft"
            className="p-1.5 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-lg border border-slate-300 shadow-xs transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Logout Icon Button */}
          <button
            type="button"
            onClick={logoutSimulated}
            title="Logout & Return to Homepage"
            className="p-1.5 bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-700 rounded-lg border border-slate-300 shadow-xs transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
