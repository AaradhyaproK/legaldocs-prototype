'use client';

import React, { useState } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { formatINR } from '@/lib/utils';
import { 
  Calculator, ChevronUp, ChevronDown, DollarSign, 
  TrendingUp, Layers, Zap, Percent, ExternalLink, ArrowRight 
} from 'lucide-react';

export function UnitEconomicsBar() {
  const { document, retailPrice, setRetailPrice, setMainView } = useDocument();
  const [isExpanded, setIsExpanded] = useState(false);

  const signersCount = document.parties?.length || 2;
  const stampDutyFaceValue = document.stampDutyAmount || 500;
  const estampApiRail = 35.0; // SHCIL / Leegality API
  const multiPartyEsignFee = 20.0 * signersCount; // UIDAI + C-DAC ESP @ ₹20 per signer
  const whatsappSmsApi = 3.0; // Meta Cloud API + SMS OTP
  const cloudStorageFee = 2.0; // S3 storage + SHA-256 anchoring
  const backendInfraTotal = estampApiRail + multiPartyEsignFee + whatsappSmsApi + cloudStorageFee;

  // 2% Payment Gateway Interchange fee on Retail Price
  const paymentGatewayInterchange = parseFloat((retailPrice * 0.02).toFixed(2));
  
  // Total Platform COGS (Infra + Gateway)
  const totalPlatformCogs = parseFloat((backendInfraTotal + paymentGatewayInterchange).toFixed(2));
  
  // Net Gross Profit Margin
  const netGrossMarginAmount = parseFloat((retailPrice - totalPlatformCogs).toFixed(2));
  const netGrossMarginPercent = Math.round((netGrossMarginAmount / retailPrice) * 100);

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40 max-w-2xl w-full px-4 font-sans pointer-events-none">
      <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-slate-200/90 text-slate-900 rounded-3xl shadow-2xl overflow-hidden transition-all duration-300">
        {/* Floating Bar Header */}
        <div 
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-3.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-800 rounded-2xl border border-emerald-200 shadow-xs">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs text-slate-900">Live Unit Economics & Margin Rail</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.2 rounded-full font-mono font-bold">
                  {netGrossMarginPercent}% Net Margin
                </span>
              </div>
              <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                COGS: <strong className="text-slate-900">{formatINR(totalPlatformCogs)}</strong> | Net Profit: <strong className="text-emerald-700 font-bold">{formatINR(netGrossMarginAmount)}</strong>/tx ({signersCount} Signers)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMainView('ECONOMICS');
              }}
              title="Open Dedicated Economics Dashboard"
              className="hidden sm:flex items-center gap-1 px-2.5 py-1 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-[11px] font-semibold transition-colors cursor-pointer shadow-xs"
            >
              Deep Dive <ArrowRight className="w-3 h-3" />
            </button>

            <button
              type="button"
              className="p-1 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Expanded Details Drawer */}
        {isExpanded && (
          <div className="p-4 bg-slate-50/90 border-t border-slate-200 space-y-3.5 text-xs">
            {/* Retail Slider */}
            <div className="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-2 shadow-xs">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">Retail SaaS Price (Adjustable):</span>
                <span className="font-bold text-sm text-emerald-800 font-mono">
                  {formatINR(retailPrice)}
                </span>
              </div>
              <input
                type="range"
                min={149}
                max={999}
                step={25}
                value={retailPrice}
                onChange={(e) => setRetailPrice(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>Starter (₹149)</span>
                <span>Standard (₹399)</span>
                <span>Enterprise (₹999)</span>
              </div>
            </div>

            {/* Structured Table */}
            <div className="space-y-1.5 font-mono text-[11px] text-slate-700">
              <div className="flex justify-between p-2 bg-white rounded-xl border border-slate-200">
                <span className="text-slate-600 font-sans">Face Value Stamp Duty (100% Pass-Through):</span>
                <span className="text-slate-900 font-bold">{formatINR(stampDutyFaceValue)}</span>
              </div>
              <div className="flex justify-between p-2 bg-white rounded-xl border border-slate-200">
                <span className="text-slate-600 font-sans">Backend Infra (CRA ₹35 + {signersCount}x eSign ₹{multiPartyEsignFee} + WhatsApp ₹3 + Cloud ₹2):</span>
                <span className="text-slate-900 font-bold">{formatINR(backendInfraTotal)}</span>
              </div>
              <div className="flex justify-between p-2 bg-white rounded-xl border border-slate-200">
                <span className="text-slate-600 font-sans">Payment Gateway Interchange (2%):</span>
                <span className="text-slate-900 font-bold">₹{paymentGatewayInterchange.toFixed(2)}</span>
              </div>
              <div className="flex justify-between p-2 bg-slate-100 font-bold border border-slate-300 text-slate-900 rounded-xl">
                <span className="font-sans">Total Platform COGS:</span>
                <span className="text-amber-800">{formatINR(totalPlatformCogs)}</span>
              </div>
              <div className="flex justify-between p-2.5 bg-emerald-50 border border-emerald-300 text-emerald-950 font-bold rounded-xl">
                <span className="font-sans">Net Gross Profit Margin:</span>
                <span className="text-emerald-800 font-bold">{formatINR(netGrossMarginAmount)} ({netGrossMarginPercent}%)</span>
              </div>
            </div>

            {/* Full Dashboard Button */}
            <button
              type="button"
              onClick={() => setMainView('ECONOMICS')}
              className="w-full py-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              Open Full Dedicated Economics & Profitability Dashboard <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
