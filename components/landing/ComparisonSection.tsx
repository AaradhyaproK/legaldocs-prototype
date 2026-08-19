'use client';

import React from 'react';
import { CheckCircle2, XCircle, Clock, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export function ComparisonSection() {
  const comparisonRows = [
    {
      feature: 'Total Turnaround Time',
      traditional: '24 to 72 Hours (Multiple visits to Sub-Registrar / Notary)',
      mudrank: 'Under 5 Minutes (Draft, Stamp & Sign online)',
      mudrankWin: true,
    },
    {
      feature: 'State e-Stamp Procurement',
      traditional: 'Black-market vendor queues + ₹200-₹500 hidden broker cuts',
      mudrank: 'Direct SHCIL CRA Treasury API at transparent statutory rates',
      mudrankWin: true,
    },
    {
      feature: 'Signatory Verification',
      traditional: 'Physical presence required, wet ink signatures easy to forge',
      mudrank: 'UIDAI Aadhaar OTP with licensed X.509 cryptographic DSCs',
      mudrankWin: true,
    },
    {
      feature: 'Court Admissibility',
      traditional: 'Subject to physical paper damage, missing notary logs',
      mudrank: '100% Admissible under Section 65B Evidence Act with SHA-256',
      mudrankWin: true,
    },
    {
      feature: 'Document Distribution',
      traditional: 'Manual scanning, postal couriers, lost physical sheets',
      mudrank: 'Instant WhatsApp Cloud API + SendGrid certified email dispatch',
      mudrankWin: true,
    },
    {
      feature: 'Pricing & Transparency',
      traditional: '₹1,200 - ₹2,500 total cost with unaccounted broker commissions',
      mudrank: 'Flat ₹399 platform automation + exact Govt stamp duty',
      mudrankWin: true,
    },
  ];

  return (
    <section className="py-14 sm:py-20 px-3 sm:px-8 bg-white font-sans border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto space-y-8 sm:space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3">
          <div className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-emerald-800 font-bold">
            The Definitive Difference
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Modern India Chooses Mudrank Over Traditional Notaries
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed px-2 sm:px-0">
            Eliminate tedious courthouse trips, forged physical seals, and extortionate broker margins.
          </p>
        </div>

        {/* Mobile View: Responsive Stacked Cards (Under md) */}
        <div className="md:hidden space-y-4">
          {comparisonRows.map((row, idx) => (
            <div key={idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3 shadow-xs">
              <h3 className="font-bold text-xs text-slate-900 border-b border-slate-200 pb-2">
                {row.feature}
              </h3>

              {/* Mudrank (Winner) */}
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs">
                <div className="font-bold text-emerald-950 flex items-center gap-1.5 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                  <span>The Mudrank.in Way:</span>
                </div>
                <p className="text-emerald-900 font-medium pl-5">{row.mudrank}</p>
              </div>

              {/* Traditional (Old Way) */}
              <div className="p-2.5 bg-rose-50/60 rounded-xl border border-rose-200 text-xs">
                <div className="font-bold text-rose-950 flex items-center gap-1.5 mb-1">
                  <XCircle className="w-3.5 h-3.5 text-rose-600" />
                  <span>Traditional Broker:</span>
                </div>
                <p className="text-rose-900/80 text-[11px] pl-5">{row.traditional}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop View: Full 3-Column Table (md and above) */}
        <div className="hidden md:block overflow-x-auto rounded-3xl border border-slate-200 shadow-lg">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-5 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 w-1/3">
                  Workflow Dimension
                </th>
                <th className="p-5 bg-slate-100/70 text-xs font-bold uppercase tracking-wider text-red-900 w-1/3">
                  <div className="flex items-center gap-1.5 text-red-700">
                    <XCircle className="w-4 h-4" /> Traditional Courthouse Broker
                  </div>
                </th>
                <th className="p-5 bg-emerald-900 text-xs font-bold uppercase tracking-wider text-white w-1/3">
                  <div className="flex items-center gap-1.5 text-emerald-300">
                    <Sparkles className="w-4 h-4" /> The Mudrank.in Way
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-5 font-bold text-slate-900 bg-white">
                    {row.feature}
                  </td>
                  <td className="p-5 text-slate-600 bg-slate-50/50 leading-relaxed">
                    <div className="flex items-start gap-2">
                      <span className="text-red-500 font-bold mt-0.5">✕</span>
                      <span>{row.traditional}</span>
                    </div>
                  </td>
                  <td className="p-5 text-emerald-950 font-semibold bg-emerald-50/40 leading-relaxed">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{row.mudrank}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
