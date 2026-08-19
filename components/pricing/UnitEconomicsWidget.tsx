'use client';

import React, { useState } from 'react';
import { LegalDocument } from '@/types';
import { formatINR } from '@/lib/utils';
import { 
  Calculator, ChevronDown, ChevronUp, DollarSign, 
  TrendingUp, Layers, HelpCircle, ArrowUpRight, Zap
} from 'lucide-react';

interface Props {
  document: LegalDocument;
}

export function UnitEconomicsWidget({ document }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [retailPrice, setRetailPrice] = useState(399);

  const signersCount = document.parties?.length || 2;
  const stampDutyPassThrough = document.stampDutyAmount || 100;
  const estampApiRailFee = 35; // StockHolding / Leegality API transaction fee
  const aadhaarEsignFee = 20 * signersCount; // UIDAI DSC transaction fee
  const whatsappSmsApiFee = 3; // Meta Cloud API + Gupshup SMS OTP
  const cloudStorageAuditFee = 2; // S3 storage + SHA-256 anchoring

  const totalPlatformCogs = estampApiRailFee + aadhaarEsignFee + whatsappSmsApiFee + cloudStorageAuditFee;
  const totalCogsWithDuty = totalPlatformCogs + stampDutyPassThrough;

  // Platform gross revenue is retailPrice (which typically excludes govt duty, or includes markup)
  const grossProfit = retailPrice - totalPlatformCogs;
  const grossMarginPercent = Math.round((grossProfit / retailPrice) * 100);

  return (
    <div className="fixed bottom-5 right-5 z-40 max-w-sm w-full font-sans">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300">
        {/* Toggle Bar */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-4 bg-slate-950 hover:bg-slate-900 flex items-center justify-between text-left transition-colors cursor-pointer border-b border-slate-800"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-xs text-slate-100">Unit Economics & Margin Engine</h4>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.5 rounded font-mono font-bold">
                  {grossMarginPercent}% Margin
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                COGS: {formatINR(totalPlatformCogs)} | Net Profit: {formatINR(grossProfit)}/tx ({signersCount} Signers)
              </p>
            </div>
          </div>

          <div className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200">
            {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </div>
        </button>

        {/* Expanded Breakdown */}
        {isOpen && (
          <div className="p-4 space-y-4 text-xs bg-slate-900 max-h-[75vh] overflow-y-auto">
            {/* Interactive Price Slider */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-300">Simulated Retail Price:</span>
                <span className="font-bold text-base text-emerald-400 font-mono">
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
                className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Budget (₹149)</span>
                <span>Standard (₹399)</span>
                <span>Enterprise (₹999)</span>
              </div>
            </div>

            {/* Cost Breakdown Table */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Direct Cost of Goods Sold (COGS)
              </span>

              <div className="space-y-1.5 text-slate-300">
                <div className="flex justify-between p-1.5 bg-slate-950/60 rounded-lg">
                  <span className="text-slate-400">e-Stamp API Rail (SHCIL/Leegality):</span>
                  <span className="font-mono font-medium">₹{estampApiRailFee}</span>
                </div>
                <div className="flex justify-between p-1.5 bg-slate-950/60 rounded-lg">
                  <span className="text-slate-400">{signersCount}x Aadhaar eSign (UIDAI + ESP @ ₹20):</span>
                  <span className="font-mono font-medium">₹{aadhaarEsignFee}</span>
                </div>
                <div className="flex justify-between p-1.5 bg-slate-950/60 rounded-lg">
                  <span className="text-slate-400">WhatsApp Cloud + SMS OTP APIs:</span>
                  <span className="font-mono font-medium">₹{whatsappSmsApiFee}</span>
                </div>
                <div className="flex justify-between p-1.5 bg-slate-950/60 rounded-lg">
                  <span className="text-slate-400">Cloud Storage & Audit Hashing:</span>
                  <span className="font-mono font-medium">₹{cloudStorageAuditFee}</span>
                </div>

                <div className="flex justify-between p-2 bg-slate-950 rounded-lg font-semibold text-slate-200 border border-slate-800">
                  <span>Total Platform COGS:</span>
                  <span className="font-mono text-amber-300">{formatINR(totalPlatformCogs)}</span>
                </div>

                <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg text-[11px] text-slate-400 border border-dashed border-slate-800">
                  <span>Govt Stamp Duty (100% Pass-Through):</span>
                  <span className="font-mono">{formatINR(stampDutyPassThrough)}</span>
                </div>
              </div>
            </div>

            {/* Unit Margin Result Card */}
            <div className="p-3.5 bg-gradient-to-br from-emerald-950 to-teal-950 border border-emerald-500/40 rounded-xl space-y-1 text-emerald-100">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-xs">Gross Margin per Transaction:</span>
                <span className="font-bold text-base text-emerald-300 font-mono">
                  {formatINR(grossProfit)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-emerald-300/80">
                <span>Gross Profit Margin (%):</span>
                <span className="font-bold font-mono">{grossMarginPercent}%</span>
              </div>
              <div className="pt-2 text-[10px] text-emerald-400/80 border-t border-emerald-800/60 flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-400" />
                Scalable SaaS economics with zero physical stamp paper logistics.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
