'use client';

import React, { useState } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { formatINR } from '@/lib/utils';
import { 
  TrendingUp, Clock, ShieldCheck, Sparkles, 
  ArrowRight, Calculator, IndianRupee, Zap
} from 'lucide-react';

export function RoiCalculator() {
  const { startDrafting, setMainView } = useDocument();
  const [monthlyVolume, setMonthlyVolume] = useState<number>(25);

  const traditionalCostPerDoc = 1250;
  const mudrankCostPerDoc = 399;
  const savingsPerDoc = traditionalCostPerDoc - mudrankCostPerDoc; // ₹851 savings

  const monthlySavings = monthlyVolume * savingsPerDoc;
  const annualSavings = monthlySavings * 12;
  const hoursSavedPerYear = Math.round(monthlyVolume * 4.2 * 12);

  return (
    <section id="pricing-calculator" className="py-14 sm:py-20 px-3 sm:px-8 bg-gradient-to-b from-[#F4F5F7] to-white font-sans">
      <div className="max-w-[1200px] mx-auto space-y-8 sm:space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3">
          <div className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-emerald-800 font-bold">
            Interactive ROI & Efficiency Calculator
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Calculate Your Time & Cost Savings With Mudrank
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed px-2 sm:px-0">
            See how much your agency, property portfolio, or enterprise saves each year.
          </p>
        </div>

        {/* Calculator Card */}
        <div className="bg-white p-4 sm:p-10 rounded-3xl border border-slate-200 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Left Controls (6 Cols) */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-500">
                Monthly Legal Agreements / e-Stamps:
              </label>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">
                  {monthlyVolume}
                </span>
                <span className="text-xs sm:text-sm text-slate-500 font-medium">documents / month</span>
              </div>
              <input
                type="range"
                min={2}
                max={500}
                step={1}
                value={monthlyVolume}
                onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[10px] sm:text-[11px] font-mono text-slate-400">
                <span>2 (Ind)</span>
                <span>25 (SMB)</span>
                <span>100 (Agency)</span>
                <span>500 (Enterprise)</span>
              </div>
            </div>

            {/* Benchmark Preset Pills */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
              {[5, 25, 50, 150, 300].map((vol) => (
                <button
                  key={vol}
                  type="button"
                  onClick={() => setMonthlyVolume(vol)}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    monthlyVolume === vol
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {vol} docs/mo
                </button>
              ))}
            </div>

            <div className="p-3 sm:p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-1 text-xs text-emerald-950">
              <div className="font-bold text-emerald-900 flex items-center gap-1.5 text-xs">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700" /> Transparent Legal Pricing:
              </div>
              <p className="text-[11px] text-emerald-800 leading-relaxed">
                Flat ₹399 platform automation fee (includes unlimited multi-signers, Aadhaar OTP authentication, tamper-proof SHA-256 sealing, and multi-channel WhatsApp delivery).
              </p>
            </div>
          </div>

          {/* Right Live Metrics Card (6 Cols) */}
          <div className="lg:col-span-6 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white p-5 sm:p-8 rounded-3xl shadow-2xl space-y-4 sm:space-y-6">
            <div className="border-b border-emerald-800/80 pb-3 sm:pb-4">
              <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-bold block">
                Estimated Annual Net Financial Savings
              </span>
              <div className="text-2xl sm:text-4xl font-extrabold text-white font-mono mt-1">
                {formatINR(annualSavings)}
                <span className="text-xs font-sans text-emerald-300 font-normal ml-2 block sm:inline mt-0.5 sm:mt-0">/ year saved</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <div className="bg-white/10 p-3 sm:p-3.5 rounded-2xl border border-white/10">
                <span className="text-[9px] sm:text-[10px] text-emerald-200 uppercase font-mono block">Hours Saved</span>
                <div className="text-lg sm:text-2xl font-extrabold text-white font-mono mt-0.5">
                  {hoursSavedPerYear.toLocaleString()} hrs
                </div>
                <span className="text-[9px] sm:text-[10px] text-slate-300">Zero queues</span>
              </div>

              <div className="bg-white/10 p-3 sm:p-3.5 rounded-2xl border border-white/10">
                <span className="text-[9px] sm:text-[10px] text-emerald-200 uppercase font-mono block">Monthly Saved</span>
                <div className="text-lg sm:text-2xl font-extrabold text-emerald-300 font-mono mt-0.5">
                  {formatINR(monthlySavings)}
                </div>
                <span className="text-[9px] sm:text-[10px] text-slate-300">Direct savings</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => startDrafting('RENTAL_AGREEMENT')}
              className="w-full py-3 sm:py-3.5 bg-emerald-400 hover:bg-emerald-300 text-emerald-950 rounded-2xl font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Start Automating Today (₹399/doc)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
