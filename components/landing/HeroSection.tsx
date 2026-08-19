'use client';

import React, { useState } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { 
  ShieldCheck, Award, CheckCircle2, ArrowRight, 
  FileText, Stamp, Sparkles, Download, Lock, Check,
  QrCode, Zap, Clock, Users, ChevronRight, Eye
} from 'lucide-react';
import { motion } from 'framer-motion';

export function HeroSection() {
  const { startDrafting, setIsVerifyModalOpen, setMainView } = useDocument();
  const [activeHeroTab, setActiveHeroTab] = useState<'ESTAMP' | 'AGREEMENT' | 'AUDIT'>('ESTAMP');

  return (
    <section className="relative overflow-hidden pt-8 sm:pt-12 pb-16 sm:pb-20 px-3 sm:px-8 bg-gradient-to-b from-white via-slate-50 to-[#F4F5F7]">
      {/* Background Ambient Grid & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#059669_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[250px] sm:h-[350px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1300px] mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 sm:space-y-6">
          {/* Animated Announcement Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-300/80 shadow-xs text-[11px] sm:text-xs font-semibold text-emerald-950 max-w-full text-left"
          >
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
            </span>
            <span className="truncate sm:whitespace-normal">⚡ 100% Legally Enforceable • IT Act 2000 & WhatsApp</span>
            <ChevronRight className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          </motion.div>

          {/* Main H1 Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.2] sm:leading-[1.15]"
          >
            Legal Agreements & e-Stamps.{' '}
            <span className="bg-gradient-to-r from-emerald-800 via-teal-700 to-emerald-600 bg-clip-text text-transparent block sm:inline mt-1 sm:mt-0">
              Drafted, Stamped & Signed in 5 Minutes.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-lg text-slate-600 leading-relaxed font-normal px-2 sm:px-0"
          >
            Zero courthouse queues or stamp broker markups. Generate legally verified rental agreements, commercial deeds, and affidavits with genuine State Treasury e-Stamps and multi-party Aadhaar OTP eSign.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <div className="w-full sm:w-auto flex flex-col items-center">
              <button
                type="button"
                onClick={() => startDrafting('RENTAL_AGREEMENT')}
                className="w-full sm:w-auto px-6 sm:px-7 py-3.5 bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-700 hover:to-teal-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-emerald-950/20 hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-emerald-300" />
                <span>Create Agreement (₹399)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-[10px] sm:text-[11px] text-slate-400 mt-1 font-medium">
                No credit card required for live preview
              </span>
            </div>

            <div className="w-full sm:w-auto flex flex-col items-center">
              <button
                type="button"
                onClick={() => setMainView('WORKSPACE')}
                className="w-full sm:w-auto px-5 sm:px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 rounded-2xl font-bold text-sm border border-slate-300 shadow-xs hover:border-slate-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Eye className="w-4 h-4 text-emerald-800" />
                <span>Explore Live Studio Demo</span>
              </button>
              <span className="text-[10px] sm:text-[11px] text-slate-400 mt-1 font-medium">
                Instant interactive playground
              </span>
            </div>
          </motion.div>
        </div>

        {/* Hero Interactive Document Mockup Component */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 sm:mt-14 max-w-4xl mx-auto"
        >
          <div className="bg-white/90 backdrop-blur-xl p-2.5 sm:p-4 rounded-3xl border border-slate-300/80 shadow-2xl shadow-slate-900/10">
            {/* Mockup Top Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between border-b border-slate-200 pb-2.5 px-1 sm:px-2 gap-2">
              <div className="flex items-center gap-2 self-start sm:self-center">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                </div>
                <span className="text-[11px] font-mono font-bold text-slate-600 ml-1 truncate">
                  IN-MH2RCAZ0M9923X • State Treasury e-Stamp
                </span>
              </div>

              {/* View switcher */}
              <div className="flex items-center gap-1 bg-slate-100 p-0.5 sm:p-1 rounded-xl text-[11px] font-semibold text-slate-600 w-full sm:w-auto overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setActiveHeroTab('ESTAMP')}
                  className={`flex-1 sm:flex-initial px-2.5 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap text-center ${
                    activeHeroTab === 'ESTAMP'
                      ? 'bg-emerald-800 text-white font-bold shadow-xs'
                      : 'hover:text-slate-900'
                  }`}
                >
                  Page 1: e-Stamp
                </button>
                <button
                  type="button"
                  onClick={() => setActiveHeroTab('AGREEMENT')}
                  className={`flex-1 sm:flex-initial px-2.5 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap text-center ${
                    activeHeroTab === 'AGREEMENT'
                      ? 'bg-emerald-800 text-white font-bold shadow-xs'
                      : 'hover:text-slate-900'
                  }`}
                >
                  Page 2: Deed
                </button>
                <button
                  type="button"
                  onClick={() => setActiveHeroTab('AUDIT')}
                  className={`flex-1 sm:flex-initial px-2.5 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap text-center ${
                    activeHeroTab === 'AUDIT'
                      ? 'bg-emerald-800 text-white font-bold shadow-xs'
                      : 'hover:text-slate-900'
                  }`}
                >
                  Page 3: Audit
                </button>
              </div>
            </div>

            {/* Mockup Canvas Rendering */}
            <div className="p-2 sm:p-8 bg-[#F6F7F9] rounded-2xl mt-2.5 flex justify-center items-center overflow-x-auto">
              {activeHeroTab === 'ESTAMP' && (
                <div className="w-full max-w-2xl bg-[#FFFDF5] border-2 border-emerald-900/40 p-4 sm:p-8 rounded-sm shadow-xl font-serif text-slate-900 relative">
                  {/* Gold Seal Overlay */}
                  <div className="absolute top-3 right-3 sm:top-6 sm:right-6 flex flex-col items-center justify-center w-14 h-14 sm:w-24 sm:h-24 rounded-full border-2 border-amber-600 bg-amber-100/90 shadow-md transform rotate-12 pointer-events-none opacity-85 sm:opacity-100">
                    <div className="w-11 h-11 sm:w-20 sm:h-20 rounded-full border border-dashed border-amber-700 flex flex-col items-center justify-center text-center p-0.5 sm:p-1">
                      <span className="text-[5px] sm:text-[7px] font-bold text-amber-900 uppercase">DIGITAL STAMP</span>
                      <Award className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-amber-800 my-0.2" />
                      <span className="text-[4px] sm:text-[6px] font-mono font-bold text-amber-900">GOVT OF INDIA</span>
                    </div>
                  </div>

                  {/* Stamp Header */}
                  <div className="text-center border-b-2 border-emerald-950 pb-2 sm:pb-3 mb-3 sm:mb-4 pr-12 sm:pr-0">
                    <div className="text-[9px] sm:text-[10px] font-sans tracking-widest text-slate-500 uppercase font-semibold">
                      Government of India • Central Record Keeping
                    </div>
                    <h3 className="text-xs sm:text-xl font-bold tracking-widest text-emerald-950 uppercase mt-0.5 leading-snug">
                      INDIA NON JUDICIAL • MAHARASHTRA
                    </h3>
                    <div className="inline-block bg-emerald-900 text-white font-sans text-[9px] sm:text-[10px] font-bold px-2 sm:px-3 py-0.5 rounded uppercase tracking-wider mt-1">
                      e-Stamp Certificate
                    </div>
                  </div>

                  {/* Stamp Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] sm:text-xs font-mono border border-slate-300 p-2.5 sm:p-3 bg-white/80 rounded">
                    <div>
                      <span className="text-slate-400 block text-[8px] sm:text-[9px] uppercase font-sans">Certificate No.</span>
                      <span className="font-bold text-slate-900">IN-MH2RCAZ0M9923X</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[8px] sm:text-[9px] uppercase font-sans">Govt Ref (GRN)</span>
                      <span className="font-bold text-slate-900">GRN-4190975428</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[8px] sm:text-[9px] uppercase font-sans">First Party</span>
                      <span className="font-semibold text-slate-800">Aniruddh Sen Sharma</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[8px] sm:text-[9px] uppercase font-sans">Second Party</span>
                      <span className="font-semibold text-slate-800">Kavita Sundaram Iyer</span>
                    </div>
                    <div className="sm:col-span-2 pt-1 border-t border-slate-200 flex justify-between items-center">
                      <span className="font-sans font-bold text-xs text-slate-700">Stamp Duty Amount:</span>
                      <span className="font-bold text-emerald-900 text-xs sm:text-sm font-mono">₹500 (Five Hundred Only)</span>
                    </div>
                  </div>

                  {/* Verification Barcode & Seal */}
                  <div className="mt-3 pt-2 border-t border-slate-300 flex flex-col sm:flex-row items-center justify-between text-[9px] sm:text-[10px] font-sans text-slate-500 gap-1">
                    <div className="flex items-center gap-1.5 text-emerald-800 font-semibold font-mono">
                      <QrCode className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Scan to Verify on SHCIL & UIDAI Registry</span>
                    </div>
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Active & Verified
                    </span>
                  </div>
                </div>
              )}

              {activeHeroTab === 'AGREEMENT' && (
                <div className="w-full max-w-2xl bg-white border border-slate-300 p-4 sm:p-8 rounded-sm shadow-xl font-serif text-slate-900 space-y-3 sm:space-y-4">
                  <div className="text-center border-b pb-2 sm:pb-3">
                    <h3 className="text-sm sm:text-lg font-bold uppercase tracking-wider text-slate-950">
                      RESIDENTIAL RENTAL LEASE AGREEMENT
                    </h3>
                    <p className="text-[10px] sm:text-xs font-sans text-slate-500 mt-0.5">Executed under Information Technology Act, 2000</p>
                  </div>
                  <p className="text-[11px] sm:text-xs text-justify leading-relaxed text-slate-700">
                    THIS LEASE AGREEMENT is made between <strong>Aniruddh Sen Sharma</strong> (Landlord) and <strong>Kavita Sundaram Iyer</strong> (Tenant) for the premises at Bandra West, Mumbai for monthly rent of ₹45,000.
                  </p>
                  {/* Signatures */}
                  <div className="pt-2 sm:pt-3 border-t-2 border-slate-900 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 font-sans">
                    <div className="p-2 sm:p-2.5 bg-emerald-50/80 rounded-lg border border-emerald-300 text-xs">
                      <div className="font-bold text-slate-900 flex items-center gap-1 text-[11px]">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Aniruddh Sen Sharma
                      </div>
                      <div className="text-[9px] font-mono text-emerald-900 mt-0.5">
                        UIDAI Aadhaar eSign • SHA-256
                      </div>
                    </div>
                    <div className="p-2 sm:p-2.5 bg-emerald-50/80 rounded-lg border border-emerald-300 text-xs">
                      <div className="font-bold text-slate-900 flex items-center gap-1 text-[11px]">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Kavita Sundaram Iyer
                      </div>
                      <div className="text-[9px] font-mono text-emerald-900 mt-0.5">
                        UIDAI Aadhaar eSign • SHA-256
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeHeroTab === 'AUDIT' && (
                <div className="w-full max-w-2xl bg-white border border-slate-300 p-4 sm:p-8 rounded-sm shadow-xl font-sans text-slate-900 space-y-2 sm:space-y-3">
                  <div className="border-b pb-2 flex items-center justify-between">
                    <h3 className="font-bold text-xs sm:text-sm uppercase text-slate-900">
                      Cryptographic Audit Trail (Sec 65B)
                    </h3>
                    <span className="text-[9px] sm:text-[10px] font-mono bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">
                      SHA-256
                    </span>
                  </div>
                  <div className="space-y-1.5 text-[11px] font-mono">
                    <div className="p-2 bg-slate-50 rounded border text-slate-700">
                      <span className="text-emerald-700 font-bold block">19 Aug 2026, 06:22 AM - Treasury e-Stamp Issued</span>
                      GRN: 4190975428 • Account Ref: SHCIL-ACC-415929
                    </div>
                    <div className="p-2 bg-slate-50 rounded border text-slate-700">
                      <span className="text-emerald-700 font-bold block">19 Aug 2026, 06:24 AM - Dual Aadhaar eSign Affixed</span>
                      Signers: 2/2 Complete • C-DAC Licensed Sub-CA
                    </div>
                    <div className="p-2 bg-emerald-50 rounded border border-emerald-200 text-emerald-950">
                      <span className="font-bold block">19 Aug 2026, 06:25 AM - Automated WhatsApp Dispatch</span>
                      Delivered to all signers via Cloud API (HTTP 200 OK)
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
