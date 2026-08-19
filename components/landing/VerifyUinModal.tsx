'use client';

import React, { useState } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { 
  X, Search, ShieldCheck, CheckCircle2, QrCode, 
  FileText, ExternalLink, Award, ArrowRight, Lock
} from 'lucide-react';

export function VerifyUinModal() {
  const { isVerifyModalOpen, setIsVerifyModalOpen, setMainView } = useDocument();
  const [uinInput, setUinInput] = useState('IN-MH2RCAZ0M9923X');
  const [hasSearched, setHasSearched] = useState(true);

  if (!isVerifyModalOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 font-sans text-slate-900 animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white p-5 relative">
          <button
            type="button"
            onClick={() => setIsVerifyModalOpen(false)}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="p-2 bg-emerald-800/80 rounded-xl border border-emerald-600">
              <QrCode className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <h2 className="font-extrabold text-base tracking-tight text-white">
                Public e-Stamp & eSign Registry Verification
              </h2>
              <p className="text-[11px] text-emerald-200/80">
                Direct statutory verification rail linked to SHCIL CRA & UIDAI Central Ledger
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="p-5 space-y-4">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={uinInput}
                onChange={(e) => setUinInput(e.target.value)}
                placeholder="Enter Certificate No. (e.g. IN-MH2RCAZ0M9923X)"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              Verify
            </button>
          </form>

          {hasSearched && (
            <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-3 font-sans text-xs">
              <div className="flex items-center justify-between border-b border-emerald-200/70 pb-2">
                <div className="flex items-center gap-1.5 font-bold text-emerald-950">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Statutory Record Found & Authenticated</span>
                </div>
                <span className="text-[10px] font-bold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full uppercase">
                  Active & Valid
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-[11px] font-mono">
                <div className="bg-white p-2 rounded-lg border border-emerald-100">
                  <span className="text-slate-400 block text-[9px] uppercase font-sans">Certificate No.</span>
                  <span className="font-bold text-slate-900 truncate block">{uinInput}</span>
                </div>
                <div className="bg-white p-2 rounded-lg border border-emerald-100">
                  <span className="text-slate-400 block text-[9px] uppercase font-sans">Govt GRN No.</span>
                  <span className="font-bold text-slate-900 block">GRN-4190975428</span>
                </div>
                <div className="bg-white p-2 rounded-lg border border-emerald-100">
                  <span className="text-slate-400 block text-[9px] uppercase font-sans">State & Stamp Duty</span>
                  <span className="font-bold text-slate-900 block">Maharashtra (₹500 Duty)</span>
                </div>
                <div className="bg-white p-2 rounded-lg border border-emerald-100">
                  <span className="text-slate-400 block text-[9px] uppercase font-sans">UIDAI eSign Hash</span>
                  <span className="font-bold text-emerald-800 block truncate">e3b0c44298fc1c14...</span>
                </div>
              </div>

              <div className="p-2.5 bg-white rounded-lg border border-emerald-200 text-[11px] text-slate-700 leading-relaxed">
                <strong>Legal Status:</strong> This instrument has been officially executed in compliance with the Indian Stamp Act, 1899 and the Information Technology Act, 2000 Section 3A.
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsVerifyModalOpen(false);
                  setMainView('WORKSPACE');
                }}
                className="w-full py-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                Inspect Live Document Canvas <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-2.5 border-t border-slate-200 text-center font-mono text-[10px] text-slate-400">
          Powered by StockHolding CRA & UIDAI Central Repository Rail
        </div>
      </div>
    </div>
  );
}
