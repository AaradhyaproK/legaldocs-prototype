'use client';

import React, { useState } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { formatINR } from '@/lib/utils';
import { 
  Calculator, TrendingUp, DollarSign, Layers, 
  ShieldCheck, ArrowLeft, Sparkles, Building2, 
  Percent, ArrowUpRight, Zap, CheckCircle2, 
  Receipt, BarChart3, PieChart, Users, HelpCircle 
} from 'lucide-react';

export function DedicatedEconomicsPage() {
  const { document, setMainView, retailPrice, setRetailPrice } = useDocument();

  const [monthlyVolume, setMonthlyVolume] = useState<number>(2500); // 2,500 transactions / month
  const [signersPerDoc, setSignersPerDoc] = useState<number>(document.parties?.length || 2);
  const [selectedStampDuty, setSelectedStampDuty] = useState<number>(document.stampDutyAmount || 500);

  // Line item COGS breakdown (per transaction)
  const estampCRAApiFee = 35.0; // StockHolding Corporation CRA integration
  const esignPerSignerFee = 20.0; // UIDAI authentication + C-DAC ESP DSC
  const totalEsignInfraFee = esignPerSignerFee * signersPerDoc; // e.g. 2 x 20 = ₹40
  const whatsappSmsApiFee = 3.0; // WhatsApp Cloud API + Gupshup SMS OTP
  const cloudStorageAuditFee = 2.0; // S3 storage + SHA-256 anchoring

  const backendInfraSubtotal = estampCRAApiFee + totalEsignInfraFee + whatsappSmsApiFee + cloudStorageAuditFee; // ₹80 for 2 signers
  const paymentGatewayInterchange = parseFloat((retailPrice * 0.02).toFixed(2)); // 2% payment gateway
  const totalPlatformCogs = parseFloat((backendInfraSubtotal + paymentGatewayInterchange).toFixed(2));
  
  // Net Gross Profit Margin per unit
  const netGrossProfitUnit = parseFloat((retailPrice - totalPlatformCogs).toFixed(2));
  const netGrossMarginPercent = Math.round((netGrossProfitUnit / retailPrice) * 100);

  // Monthly & Annualized Projections
  const monthlyGrossRevenue = retailPrice * monthlyVolume;
  const monthlyPlatformCogs = totalPlatformCogs * monthlyVolume;
  const monthlyNetGrossProfit = netGrossProfitUnit * monthlyVolume;
  const annualGrossProfit = monthlyNetGrossProfit * 12;

  // Preset pricing tiers
  const pricingTiers = [
    {
      name: 'Consumer / Starter',
      price: 149,
      description: 'Single affidavits, personal declarations & simple agreements',
      badge: 'High Volume',
      color: 'border-blue-200 bg-blue-50/40 text-blue-900',
    },
    {
      name: 'Standard Agreement',
      price: 399,
      description: 'Residential 11-month rental agreements & mutual NDAs (2 signers)',
      badge: 'Most Popular',
      color: 'border-emerald-300 bg-emerald-50/60 text-emerald-950 ring-2 ring-emerald-500/20',
    },
    {
      name: 'Corporate Commercial',
      price: 799,
      description: 'Commercial office leases, vendor deeds & multi-signatory contracts',
      badge: 'High Margin',
      color: 'border-purple-200 bg-purple-50/40 text-purple-900',
    },
    {
      name: 'Enterprise Bulk Suite',
      price: 1499,
      description: 'Board resolutions, syndicated loan deeds & custom corporate workflows',
      badge: 'Enterprise',
      color: 'border-amber-200 bg-amber-50/40 text-amber-950',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-8 space-y-8 font-sans text-slate-900 pb-32">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <button
            type="button"
            onClick={() => setMainView('WORKSPACE')}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-800 transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Document Studio & Workspace
          </button>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl border border-emerald-200 shadow-xs">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Unit Economics, COGS & Profitability Engine
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Comprehensive financial breakdown of Indian legal-tech digital stamping & UIDAI eSign rail
              </p>
            </div>
          </div>
        </div>

        {/* Live Metric Pill */}
        <div className="bg-emerald-50 border border-emerald-300 p-3.5 rounded-2xl flex items-center gap-4 shadow-xs">
          <div>
            <span className="text-[10px] uppercase font-bold text-emerald-800 block">Current Gross Margin</span>
            <span className="text-2xl font-black text-emerald-800 font-mono">{netGrossMarginPercent}%</span>
          </div>
          <div className="border-l border-emerald-200 pl-4">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Net Profit / Unit</span>
            <span className="text-base font-bold text-slate-900 font-mono">{formatINR(netGrossProfitUnit)}</span>
          </div>
        </div>
      </div>

      {/* SECTION 1: Multi-Tier Pricing Architecture */}
      <div className="space-y-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">1. Product Pricing Tiers & Benchmark Rates</h2>
          <p className="text-xs text-slate-500">
            Select a standard market tier or adjust the custom price slider below to test unit profitability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pricingTiers.map((tier) => {
            const isCurrent = retailPrice === tier.price;
            const tierCogs = backendInfraSubtotal + (tier.price * 0.02);
            const tierMargin = Math.round(((tier.price - tierCogs) / tier.price) * 100);

            return (
              <div
                key={tier.name}
                onClick={() => setRetailPrice(tier.price)}
                className={`p-5 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isCurrent
                    ? 'border-emerald-600 bg-emerald-50/70 shadow-md ring-2 ring-emerald-600/20'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {tier.badge}
                    </span>
                    {isCurrent && (
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Active
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-sm text-slate-900">{tier.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{tier.description}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200/80 flex items-baseline justify-between font-mono">
                  <span className="text-xl font-extrabold text-slate-900">{formatINR(tier.price)}</span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-md">
                    {tierMargin}% Margin
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Dynamic Volume & Price Simulation Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Interactive Calculator Controls (5 Columns) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <BarChart3 className="w-5 h-5 text-emerald-800" />
            <h3 className="font-bold text-sm text-slate-900">Interactive SaaS Profitability Controls</h3>
          </div>

          {/* Retail Price Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700">Retail SaaS Price:</span>
              <span className="font-bold text-base text-emerald-800 font-mono">{formatINR(retailPrice)}</span>
            </div>
            <input
              type="range"
              min={99}
              max={1999}
              step={25}
              value={retailPrice}
              onChange={(e) => setRetailPrice(Number(e.target.value))}
              className="w-full accent-emerald-800 cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>₹99 (Minimum)</span>
              <span>₹399 (Standard)</span>
              <span>₹1,999 (Max)</span>
            </div>
          </div>

          {/* Monthly Transaction Volume Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700">Monthly Executed Documents:</span>
              <span className="font-bold text-base text-slate-900 font-mono">{monthlyVolume.toLocaleString()} tx/mo</span>
            </div>
            <input
              type="range"
              min={100}
              max={25000}
              step={100}
              value={monthlyVolume}
              onChange={(e) => setMonthlyVolume(Number(e.target.value))}
              className="w-full accent-emerald-800 cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>100 tx</span>
              <span>2,500 tx (Growth)</span>
              <span>25,000 tx (Scale)</span>
            </div>
          </div>

          {/* Signers Count Selector */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700">Signatories per Document:</span>
              <span className="font-bold text-sm text-slate-900 font-mono">{signersPerDoc} Parties</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[2, 3, 4, 5].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setSignersPerDoc(cnt)}
                  className={`py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    signersPerDoc === cnt
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {cnt} Signers
                </button>
              ))}
            </div>
            <span className="text-[10px] text-slate-500 block">
              UIDAI eSign cost scales at ₹20 per authenticated signer.
            </span>
          </div>

          {/* Government Stamp Duty Selector */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700">Govt Stamp Duty (Pass-Through):</span>
              <span className="font-bold text-sm text-slate-900 font-mono">{formatINR(selectedStampDuty)}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[100, 500].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setSelectedStampDuty(amt)}
                  className={`py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    selectedStampDuty === amt
                      ? 'bg-amber-100 text-amber-900 border-amber-400 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {formatINR(amt)} Duty
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Financial Projections & Detailed Ledger (7 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Top Monthly/Annual Projections Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Monthly Gross Revenue
              </span>
              <span className="text-xl font-extrabold text-slate-900 font-mono mt-1 block">
                {formatINR(monthlyGrossRevenue)}
              </span>
              <span className="text-[10px] text-slate-500 mt-1 block font-mono">
                {monthlyVolume.toLocaleString()} tx @ {formatINR(retailPrice)}
              </span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Monthly Platform COGS
              </span>
              <span className="text-xl font-extrabold text-amber-700 font-mono mt-1 block">
                {formatINR(monthlyPlatformCogs)}
              </span>
              <span className="text-[10px] text-slate-500 mt-1 block font-mono">
                {formatINR(totalPlatformCogs)} / tx infra fee
              </span>
            </div>

            <div className="bg-emerald-900 text-white p-5 rounded-3xl shadow-md flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block">
                  Monthly Net Gross Profit
                </span>
                <span className="text-xl font-extrabold text-emerald-100 font-mono mt-1 block">
                  {formatINR(monthlyNetGrossProfit)}
                </span>
              </div>
              <span className="text-[10px] text-emerald-200 mt-2 font-mono font-semibold">
                Annual Run-Rate: {formatINR(annualGrossProfit)}
              </span>
            </div>
          </div>

          {/* Itemized Direct Cost of Goods Sold (COGS) Ledger */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 font-sans">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  Itemized Direct Cost of Goods Sold (COGS) Ledger
                </h3>
                <p className="text-xs text-slate-500">Per single executed legal document transaction</p>
              </div>
              <span className="text-[10px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-bold">
                Direct Infrastructure
              </span>
            </div>

            <div className="space-y-2.5 font-mono text-xs text-slate-700">
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                <div>
                  <span className="font-sans font-semibold text-slate-900 block">1. State e-Stamp CRA API Rail</span>
                  <span className="text-[10px] text-slate-500 font-sans">StockHolding Corporation of India Treasury API</span>
                </div>
                <span className="font-bold text-slate-900">₹{estampCRAApiFee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                <div>
                  <span className="font-sans font-semibold text-slate-900 block">2. Multi-Party UIDAI Aadhaar eSign ({signersPerDoc}x Signers)</span>
                  <span className="text-[10px] text-slate-500 font-sans">C-DAC / NSDL Licensed ESP Gateway @ ₹20.00 / signature</span>
                </div>
                <span className="font-bold text-slate-900">₹{totalEsignInfraFee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                <div>
                  <span className="font-sans font-semibold text-slate-900 block">3. Multi-Channel WhatsApp & SMS OTP</span>
                  <span className="text-[10px] text-slate-500 font-sans">Meta Cloud API document bubble + Gupshup transactional SMS</span>
                </div>
                <span className="font-bold text-slate-900">₹{whatsappSmsApiFee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                <div>
                  <span className="font-sans font-semibold text-slate-900 block">4. Cloud Storage & Cryptographic SHA-256 Hashing</span>
                  <span className="text-[10px] text-slate-500 font-sans">S3 bucket archival + Evidence Act audit timeline serialization</span>
                </div>
                <span className="font-bold text-slate-900">₹{cloudStorageAuditFee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                <div>
                  <span className="font-sans font-semibold text-slate-900 block">5. Payment Gateway Interchange (2.0%)</span>
                  <span className="text-[10px] text-slate-500 font-sans">Razorpay / Cashfree UPI, Card & NetBanking MDR</span>
                </div>
                <span className="font-bold text-slate-900">₹{paymentGatewayInterchange.toFixed(2)}</span>
              </div>

              {/* Total Platform COGS */}
              <div className="flex justify-between p-3 bg-slate-100 rounded-xl border border-slate-300 font-bold text-slate-900 text-sm">
                <span className="font-sans">Total Platform COGS (Excl. Govt Duty):</span>
                <span className="text-amber-800">{formatINR(totalPlatformCogs)}</span>
              </div>

              {/* Net Profit */}
              <div className="flex justify-between p-3.5 bg-emerald-50 rounded-xl border border-emerald-300 font-bold text-emerald-950 text-sm shadow-xs">
                <span className="font-sans">Net Gross Profit Margin / Transaction:</span>
                <span className="text-emerald-800 text-base">{formatINR(netGrossProfitUnit)} ({netGrossMarginPercent}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Digital Automation vs Physical Legal Stamping Comparison */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-900">3. Strategic Advantages: Digital Rail vs Physical Stamping</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-bold text-emerald-800 uppercase text-[10px]">Zero Physical Logistics</span>
            <p className="text-slate-600 leading-relaxed">
              Traditional physical stamp papers incur ₹150 - ₹300 per transaction in courier fees, notary charges, and manual vendor markups. Digital e-Stamping completely eliminates physical paper handling.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-bold text-emerald-800 uppercase text-[10px]">Instant 2-Second Turnaround</span>
            <p className="text-slate-600 leading-relaxed">
              Agreements are drafted, stamped, and signed concurrently in under 2 minutes instead of 2 to 4 business days of offline document courier rounds.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-bold text-emerald-800 uppercase text-[10px]">Tamper-Evident Evidence</span>
            <p className="text-slate-600 leading-relaxed">
              Full evidentiary admissibility under Section 65B of the Indian Evidence Act and Section 3A of the IT Act, 2000 with SHA-256 integrity seals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
