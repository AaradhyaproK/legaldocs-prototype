'use client';

import React from 'react';
import { useDocument } from '@/context/DocumentContext';
import { 
  ShieldCheck, ExternalLink, Sparkles, ArrowRight, 
  Lock, Landmark, Scale, Heart, QrCode
} from 'lucide-react';

export function LandingFooter() {
  const { startDrafting, setIsVerifyModalOpen, setMainView } = useDocument();

  return (
    <footer className="bg-slate-950 text-white font-sans overflow-hidden border-t border-slate-800">
      {/* Final CTA Banner */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-8 py-16">
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-950 rounded-3xl p-8 sm:p-12 border border-emerald-700/60 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-3 max-w-xl relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800/80 border border-emerald-500/50 text-[10px] font-mono uppercase text-emerald-200">
              <Sparkles className="w-3 h-3 text-emerald-300" />
              Instant 5-Minute Execution
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Ready to execute your legal agreement without stepping outside?
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
              Join thousands of landlords, founders, real estate brokers, and enterprises streamlining their legal operations with Mudrank.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => startDrafting('RENTAL_AGREEMENT')}
              className="px-7 py-3.5 bg-white hover:bg-emerald-50 text-emerald-950 rounded-2xl font-bold text-xs shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Draft Agreement (₹399)</span>
              <ArrowRight className="w-4 h-4 text-emerald-800" />
            </button>
            <button
              type="button"
              onClick={() => setIsVerifyModalOpen(true)}
              className="px-5 py-3.5 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-200 border border-emerald-700/60 rounded-2xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              <span>Verify UIN</span>
            </button>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12 border-b border-slate-800/80 mt-12 text-xs">
          {/* Col 1: Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img 
                src="/logo-mudranka.svg" 
                alt="mudrank.in Logo" 
                className="h-8 w-auto object-contain bg-white p-1 rounded-lg"
              />
              <span className="font-extrabold text-base text-white">
                mudrank<span className="text-emerald-400 font-serif italic">.in</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Next-generation legal-fintech infrastructure for statutory e-stamping, legal deed automation, and multi-party UIDAI Aadhaar eSign.
            </p>
          </div>

          {/* Col 2: Legal Templates */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-200">Legal Templates</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><button type="button" onClick={() => startDrafting('RENTAL_AGREEMENT')} className="hover:text-emerald-300">Residential Rental Agreement</button></li>
              <li><button type="button" onClick={() => startDrafting('COMMERCIAL_LEASE')} className="hover:text-emerald-300">Commercial Office Lease</button></li>
              <li><button type="button" onClick={() => startDrafting('LEAVE_AND_LICENSE')} className="hover:text-emerald-300">Leave & License Agreement</button></li>
              <li><button type="button" onClick={() => startDrafting('SALE_AGREEMENT')} className="hover:text-emerald-300">Property Sale Agreement</button></li>
              <li><button type="button" onClick={() => startDrafting('NDA')} className="hover:text-emerald-300">Founder & Bilateral NDA</button></li>
              <li><button type="button" onClick={() => startDrafting('EMPLOYMENT_CONTRACT')} className="hover:text-emerald-300">Employment Contract</button></li>
              <li><button type="button" onClick={() => startDrafting('LOAN_AGREEMENT')} className="hover:text-emerald-300">Loan & Promissory Note</button></li>
              <li><button type="button" onClick={() => startDrafting('POWER_OF_ATTORNEY')} className="hover:text-emerald-300">General Power of Attorney</button></li>
              <li><button type="button" onClick={() => startDrafting('CUSTOM_DOCUMENT')} className="hover:text-emerald-300">Custom / Blank Legal Drafter</button></li>
            </ul>
          </div>

          {/* Col 3: Platform Rails */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-200">Statutory Rails</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><a href="#state-coverage" className="hover:text-emerald-300">StockHolding (SHCIL) CRA Rails</a></li>
              <li><button type="button" onClick={() => setIsVerifyModalOpen(true)} className="hover:text-emerald-300">Public e-Stamp Verification</button></li>
              <li><button type="button" onClick={() => setMainView('ECONOMICS')} className="hover:text-emerald-300">Unit Economics & COGS Ledger</button></li>
              <li><a href="#pricing-calculator" className="hover:text-emerald-300">ROI & Cost Calculator</a></li>
            </ul>
          </div>

          {/* Col 4: Statutory Compliance */}
          <div className="space-y-2.5 font-mono text-[11px]">
            <h4 className="font-bold font-sans text-xs uppercase tracking-wider text-slate-200">Statutory Standards</h4>
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1 text-slate-400">
              <div className="text-emerald-400 font-bold font-sans text-xs">IT Act 2000 & Evidence Act</div>
              <div>• Section 3A & 5 Validated</div>
              <div>• Section 65B Electronic Record</div>
              <div>• DPDP Act 2023 Compliant</div>
            </div>
          </div>
        </div>

        {/* Bar Council of India Disclaimer */}
        <div className="py-6 border-b border-slate-800/80 text-[10px] text-slate-500 leading-relaxed text-justify">
          <strong>Statutory Notice & Disclaimer:</strong> As per the rules of the Bar Council of India, Mudrank.in is an automated legal-technology and statutory workflow facilitation platform. Mudrank.in is not a law firm, does not provide legal advice, and does not solicit clients. All templates, e-stamp certificates, and e-signatures are generated based on user inputs and processed via licensed government certifying rails (SHCIL & UIDAI ESPs).
        </div>

        {/* Bottom Attribution Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>
            © 2026 <strong>mudrank.in</strong>. All statutory rights reserved.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Powered & Built by</span>
            <a
              href="https://snab.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-emerald-400 hover:text-emerald-300 hover:underline flex items-center gap-1 transition-colors"
            >
              SNAB Innovations <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
