'use client';

import React from 'react';
import { ShieldCheck, Landmark, Lock, CheckCircle2, Award, Scale } from 'lucide-react';

export function TrustTicker() {
  const trustItems = [
    { label: 'SHCIL Authorized Rails', sub: 'Direct State Treasury Stamping', icon: Landmark },
    { label: 'UIDAI Aadhaar eSign Compliant', sub: 'C-DAC Licensed DSC Provider', icon: ShieldCheck },
    { label: 'Section 65B Admissible', sub: 'Indian Evidence Act 1872', icon: Scale },
    { label: 'DPDP Act 2023 Ready', sub: 'Zero Aadhaar Biometric Retention', icon: Lock },
    { label: '256-Bit SHA Checksums', sub: 'Tamper-Proof Digital Seal', icon: Award },
  ];

  return (
    <div className="w-full bg-slate-900 text-white py-6 border-y border-slate-800 overflow-hidden font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Statutory Trust & Infrastructure Standard:
          </div>

          <div className="flex flex-wrap items-center gap-8 lg:gap-12">
            {trustItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-emerald-950/80 border border-emerald-700/60 text-emerald-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100">{item.label}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{item.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
