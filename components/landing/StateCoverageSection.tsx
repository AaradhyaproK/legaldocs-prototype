'use client';

import React from 'react';
import { useDocument } from '@/context/DocumentContext';
import { INDIAN_STATES } from '@/lib/sampleData';
import { Landmark, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

export function StateCoverageSection() {
  const { startDrafting, updateDocument } = useDocument();

  const handleSelectState = (stateName: string, stampDuty: number) => {
    updateDocument({ state: stateName, stampDutyAmount: stampDuty });
    startDrafting('RENTAL_AGREEMENT');
  };

  return (
    <section id="state-coverage" className="py-20 px-4 sm:px-8 bg-white font-sans border-b border-slate-200">
      <div className="max-w-[1300px] mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-800 font-bold">
            Pan-India Statutory Reach
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Official State e-Stamp Coverage Across India
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Integrated directly with State Government Treasuries and StockHolding Corporation of India (SHCIL).
          </p>
        </div>

        {/* State Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INDIAN_STATES.slice(0, 8).map((st) => (
            <div
              key={st.code}
              onClick={() => handleSelectState(st.name, st.stampDuty)}
              className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-emerald-50/50 hover:border-emerald-400 transition-all cursor-pointer group shadow-xs hover:shadow-md"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">
                  {st.code}
                </span>
                <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3" /> Treasury Live
                </span>
              </div>
              <h4 className="font-bold text-sm text-slate-900 group-hover:text-emerald-900 transition-colors">
                {st.name}
              </h4>
              <div className="flex items-baseline justify-between mt-2 pt-2 border-t border-slate-200 text-xs">
                <span className="text-slate-500 text-[11px]">Base Stamp Duty:</span>
                <span className="font-bold font-mono text-emerald-800">₹{st.stampDuty}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => startDrafting('RENTAL_AGREEMENT')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            <span>Draft Agreement For Your State</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
