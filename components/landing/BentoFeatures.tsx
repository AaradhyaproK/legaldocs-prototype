'use client';

import React from 'react';
import { useDocument } from '@/context/DocumentContext';
import { 
  FileText, Stamp, Users, Send, CheckCircle2, 
  ArrowRight, ShieldCheck, QrCode, Smartphone, 
  MessageSquare, Sparkles, Award, Lock, Landmark
} from 'lucide-react';
import { motion } from 'framer-motion';

export function BentoFeatures() {
  const { startDrafting, setIsStampingModalOpen, setMainView } = useDocument();

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-8 bg-[#F4F5F7] font-sans">
      <div className="max-w-[1300px] mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-800 font-bold">
            Full-Stack Digital Execution Engine
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How Mudrank Automates The Entire Legal Lifecycle
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            From drafting custom covenants to real-time state treasury stamping and UIDAI cryptographic execution.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Bento 1: Dynamic Form & Clause Compiler (7 Cols) */}
          <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                <FileText className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  1. Multi-Step Legal Clause Compiler
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Input basic parameters like rent, deposit, lock-in, and notice periods. Our rule engine generates battle-tested, court-enforceable legal covenants with zero manual drafting errors.
                </p>
              </div>

              {/* Visual Preview */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center text-[10px] text-slate-500 font-sans border-b border-slate-200 pb-1.5 font-bold">
                  <span>INPUT PARAMETERS</span>
                  <span className="text-emerald-700">COMPILED CLAUSE #3</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 space-y-1 font-sans">
                    <div className="text-slate-400 text-[10px]">Monthly Rent: ₹45,000</div>
                    <div className="text-slate-400 text-[10px]">Lock-In: 6 Months</div>
                    <div className="text-emerald-800 font-semibold text-[10px]">State: Karnataka (₹500 Duty)</div>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-emerald-200 text-slate-800 text-[10px] leading-relaxed font-serif">
                    "The Tenant covenants to pay monthly consideration of INR 45,000 on or before the 5th day of every calendar month..."
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Supports Custom Deed Raw Text & Multi-Page Uploads</span>
              <button
                type="button"
                onClick={() => startDrafting('RENTAL_AGREEMENT')}
                className="text-emerald-800 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer"
              >
                Try Drafting <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Bento 2: Government e-Stamp Engine (5 Cols) */}
          <div className="md:col-span-5 bg-gradient-to-br from-amber-50/80 via-white to-amber-50/40 p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                <Stamp className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-900 transition-colors">
                  2. State Treasury e-Stamp Engine
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct StockHolding (SHCIL) CRA integration. Official Non-Judicial e-Stamp certificate generated with Government Reference Number (GRN) and affixed as Page 1.
                </p>
              </div>

              {/* Certificate Visual Mini */}
              <div className="bg-white p-3.5 rounded-2xl border border-amber-300 shadow-xs space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-bold text-amber-900 font-sans">GOVT OF MAHARASHTRA</span>
                  <span className="bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded text-[9px] font-bold">DUTY: ₹500</span>
                </div>
                <div className="text-[11px] text-slate-700 truncate">
                  Cert: IN-MH2RCAZ0M9923X
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-sans pt-1 border-t border-slate-100">
                  <span>StockHolding Record</span>
                  <span className="text-emerald-700 font-bold flex items-center gap-0.5">
                    <CheckCircle2 className="w-3 h-3" /> Treasury Affixed
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Valid across all 28 States & 8 UTs</span>
              <button
                type="button"
                onClick={() => startDrafting('RENTAL_AGREEMENT')}
                className="text-amber-800 hover:text-amber-900 font-bold flex items-center gap-1 cursor-pointer"
              >
                Procure e-Stamp <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Bento 3: Dual-Party Remote Aadhaar eSign (5 Cols) */}
          <div className="md:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-800 transition-colors">
                  3. Multi-Party Aadhaar eSign
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Signatories anywhere in India or abroad can execute via UIDAI Aadhaar OTP. Automatically binds licensed X.509 cryptographic digital certificates with biometric timestamps.
                </p>
              </div>

              {/* Signer Visual Mini */}
              <div className="space-y-2 text-xs">
                <div className="p-2.5 bg-emerald-50/70 rounded-xl border border-emerald-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[10px] font-bold">1</span>
                    <div>
                      <div className="font-bold text-xs text-slate-900">Landlord (Mumbai)</div>
                      <div className="text-[10px] text-slate-500 font-mono">XXXX-XXXX-5678</div>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" /> eSigned
                  </span>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-400 text-white flex items-center justify-center text-[10px] font-bold">2</span>
                    <div>
                      <div className="font-bold text-xs text-slate-900">Tenant (Bengaluru)</div>
                      <div className="text-[10px] text-slate-500 font-mono">XXXX-XXXX-9921</div>
                    </div>
                  </div>
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                    Pending OTP
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Add N-signers & witnesses anytime</span>
              <button
                type="button"
                onClick={() => startDrafting('RENTAL_AGREEMENT')}
                className="text-teal-800 hover:text-teal-900 font-bold flex items-center gap-1 cursor-pointer"
              >
                Explore eSign <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Bento 4: Multi-Channel Instant Dispatch & Webhook (7 Cols) */}
          <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                <Send className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  4. Automated WhatsApp & SendGrid Dispatch
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Upon final signature, the platform seals the PDF with a SHA-256 tamper-proof checksum and immediately dispatches the certified bundle to WhatsApp and Email with Section 65B Audit logs.
                </p>
              </div>

              {/* WhatsApp Mockup Bubble */}
              <div className="bg-[#EFEAE2] p-4 rounded-2xl border border-slate-200 font-sans space-y-2">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none max-w-sm shadow-xs border border-slate-200 text-xs space-y-1.5">
                  <div className="font-bold text-emerald-950 flex items-center justify-between">
                    <span>mudrank.in Automated Delivery</span>
                    <span className="text-[10px] text-slate-400 font-normal">Just now</span>
                  </div>
                  <p className="text-[11px] text-slate-700 leading-relaxed">
                    Hello Aniruddh! Your <strong>Rental Agreement & e-Stamp (Ref: DOC-25A97736)</strong> has been successfully executed and sealed.
                  </p>
                  <div className="p-2 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-red-600 shrink-0" />
                    <div className="flex-1 truncate text-[10px] font-mono font-bold text-slate-800">
                      Rental_Agreement_Sealed.pdf
                    </div>
                    <span className="text-[9px] text-slate-400">1.2 MB</span>
                  </div>
                  <div className="text-right text-[10px] text-emerald-600 font-bold">
                    ✓✓ Delivered & Sealed
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Enterprise Webhook API (HTTP 200 OK) included</span>
              <button
                type="button"
                onClick={() => startDrafting('RENTAL_AGREEMENT')}
                className="text-emerald-800 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer"
              >
                Get Started <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
