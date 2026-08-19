'use client';

import React, { useEffect, useState } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { 
  Check, 
  Send, 
  MessageSquare, 
  Mail, 
  Download, 
  RotateCcw, 
  ShieldCheck, 
  X,
  FileText, 
  CheckCircle2, 
  Receipt, 
  Eye, 
  Shield,
  Clock
} from 'lucide-react';
import { formatINR } from '@/lib/utils';
import confetti from 'canvas-confetti';

export function ExecutionCelebrationModal() {
  const { 
    document, 
    isCelebrationModalOpen, 
    setIsCelebrationModalOpen, 
    downloadSealedPdf, 
    resetDocument,
    setActiveStep,
    setActiveA4Page
  } = useDocument();

  const [activeTab, setActiveTab] = useState<'DISPATCH' | 'RECEIPT'>('DISPATCH');
  const [currentTime, setCurrentTime] = useState('10:24 AM');

  useEffect(() => {
    if (isCelebrationModalOpen) {
      // Set current formatted time
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));

      // Subtle confetti burst
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.45 },
        colors: ['#10B981', '#064E3B', '#F59E0B', '#3B82F6', '#14B8A6'],
      });
    }
  }, [isCelebrationModalOpen]);

  if (!isCelebrationModalOpen) return null;

  const handleDraftNew = () => {
    setIsCelebrationModalOpen(false);
    resetDocument();
    setActiveStep(1);
  };

  const handleInspectCanvas = () => {
    setIsCelebrationModalOpen(false);
    setActiveStep(4);
    setActiveA4Page(2);
  };

  // Payment Breakdown Calculations
  const statutoryDuty = document.stampDutyAmount || 500;
  const craRailFee = 35;
  const esignFee = (document.parties.length || 2) * 20;
  const platformFee = 399;
  const gst = Math.round((platformFee + craRailFee + esignFee) * 0.18);
  const totalPaid = statutoryDuty + craRailFee + esignFee + platformFee + gst;

  const phone1 = document.parties[0]?.phone || '+91 98450 12345';
  const phone2 = document.parties[1]?.phone || '+91 97110 98765';
  const email1 = document.parties[0]?.email || 'ramesh.sharma@example.com';
  const certNumber = document.estamp?.certNumber || 'IN-DL2026-98124';
  const hash = document.sealedDocumentHash || '6d3453ea19dec2db614465e6d45201586d3453ea198f7e2a9b3c4d5e6f7a8b9c';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 font-sans animate-in fade-in duration-200">
      {/* Outer Card with Bottom Shield Peak */}
      <div className="relative max-w-[620px] w-full animate-in zoom-in-95 duration-200">
        
        {/* Main White Card Container */}
        <div className="bg-white rounded-[32px] shadow-2xl border border-slate-100 overflow-hidden flex flex-col relative text-slate-900 pb-8">
          
          {/* Close 'X' Button */}
          <button
            type="button"
            onClick={handleInspectCanvas}
            className="absolute top-6 right-6 p-1 text-slate-400 hover:text-slate-600 transition-colors z-20 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="pt-8 px-6 sm:px-10 pb-2 space-y-6">
            
            {/* Top Success Badge with Floating Particle Accents */}
            <div className="text-center space-y-3">
              <div className="relative inline-block">
                {/* Floating Confetti Shapes */}
                <div className="absolute -top-3 -left-8 w-2.5 h-2.5 rounded-full bg-amber-300 opacity-90 animate-bounce" style={{ animationDelay: '0.1s' }} />
                <div className="absolute top-1 -right-8 w-2.5 h-2.5 rounded-sm bg-emerald-400 opacity-90 rotate-45 animate-bounce" style={{ animationDelay: '0.3s' }} />
                <div className="absolute -top-5 right-2 w-3 h-1.5 rounded-full bg-teal-400 opacity-90 rotate-12" />
                <div className="absolute bottom-2 -left-6 w-2 h-2 rounded-sm bg-emerald-300 rotate-12" />
                <div className="absolute bottom-0 -right-7 w-2 h-2 rounded-full bg-teal-300" />

                {/* Concentric Circle Icon */}
                <div className="w-20 h-20 rounded-full bg-[#EBF7F2] flex items-center justify-center mx-auto ring-8 ring-[#F3FAF6]">
                  <div className="w-13 h-13 rounded-full bg-[#059669] flex items-center justify-center shadow-md text-white">
                    <Check className="w-7 h-7 stroke-[3]" />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-[22px] font-extrabold text-[#0F172A] tracking-tight">
                  All done! Document executed & dispatched
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-500 max-w-md mx-auto leading-relaxed">
                  State e-Stamp <span className="font-medium text-slate-700">{certNumber}</span> affixed • {document.parties.length} UIDAI DSC Signatures Authenticated
                </p>
              </div>
            </div>

            {/* Sub-Tab Switcher (Multi-Channel Dispatch vs Official Payment Receipt) */}
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setActiveTab('DISPATCH')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'DISPATCH'
                    ? 'bg-white text-slate-900 border border-slate-200 shadow-xs ring-1 ring-slate-100 font-bold'
                    : 'bg-slate-100/80 text-slate-600 hover:text-slate-900 border border-transparent'
                }`}
              >
                <Send className="w-3.5 h-3.5 text-emerald-600" />
                <span>Multi-Channel Dispatch</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('RECEIPT')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'RECEIPT'
                    ? 'bg-white text-slate-900 border border-slate-200 shadow-xs ring-1 ring-slate-100 font-bold'
                    : 'bg-slate-100/80 text-slate-600 hover:text-slate-900 border border-transparent'
                }`}
              >
                <Receipt className="w-3.5 h-3.5 text-slate-500" />
                <span>Official Payment Receipt ({formatINR(totalPaid)})</span>
              </button>
            </div>

            {/* TAB 1: MULTI-CHANNEL TIMELINE LIST */}
            {activeTab === 'DISPATCH' && (
              <div className="relative pl-6 space-y-3.5 pt-2 animate-in fade-in duration-150">
                {/* Connecting Vertical Line */}
                <div className="absolute left-[39px] top-6 bottom-6 w-0.5 bg-slate-200 -z-0" />

                {/* 1. WhatsApp Card */}
                <div className="relative flex items-center gap-3.5 z-10">
                  <div className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm ring-4 ring-white">
                    <MessageSquare className="w-5 h-5 fill-current" />
                  </div>

                  <div className="flex-1 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900">WhatsApp Cloud API Dispatch</span>
                        <span className="text-[10px] font-semibold text-emerald-800 bg-[#E8F8F0] px-2 py-0.5 rounded-md">
                          Direct Delivery
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-normal truncate max-w-[280px] sm:max-w-[320px]">
                        Dispatched executable PDF to {phone1} & {phone2}
                      </p>
                    </div>

                    <div className="bg-[#EBF7F2] text-[#059669] px-3.5 py-1.5 rounded-xl text-center shrink-0">
                      <div className="flex items-center justify-center gap-1 font-bold text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Delivered</span>
                      </div>
                      <div className="text-[9px] text-slate-400 font-mono mt-0.5">{currentTime}</div>
                    </div>
                  </div>
                </div>

                {/* 2. SendGrid Email Card */}
                <div className="relative flex items-center gap-3.5 z-10">
                  <div className="w-11 h-11 rounded-full bg-[#3B82F6] text-white flex items-center justify-center shrink-0 shadow-sm ring-4 ring-white">
                    <Mail className="w-5 h-5" />
                  </div>

                  <div className="flex-1 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900">SendGrid Encrypted Email</span>
                        <span className="text-[10px] font-semibold text-blue-800 bg-[#EFF6FF] px-2 py-0.5 rounded-md">
                          SMTP TLS
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-normal truncate max-w-[280px] sm:max-w-[320px]">
                        Delivered with Evidence Act Sec 65B Certificate to {email1}
                      </p>
                    </div>

                    <div className="bg-[#EFF6FF] text-[#2563EB] px-4 py-1.5 rounded-xl text-center shrink-0">
                      <div className="flex items-center justify-center gap-1 font-bold text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Sent</span>
                      </div>
                      <div className="text-[9px] text-slate-400 font-mono mt-0.5">{currentTime}</div>
                    </div>
                  </div>
                </div>

                {/* 3. Tamper-Proof SHA-256 Card */}
                <div className="relative flex items-center gap-3.5 z-10">
                  <div className="w-11 h-11 rounded-full bg-[#7C3AED] text-white flex items-center justify-center shrink-0 shadow-sm ring-4 ring-white">
                    <Shield className="w-5 h-5 fill-current" />
                  </div>

                  <div className="flex-1 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900">Tamper-Proof SHA-256</span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono truncate max-w-[280px] sm:max-w-[320px]">
                        {hash.slice(0, 32)}...
                      </p>
                    </div>

                    <div className="bg-[#FAF5FF] text-[#7C3AED] px-3.5 py-1.5 rounded-xl text-center shrink-0">
                      <div className="flex items-center justify-center gap-1 font-bold text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Immutable</span>
                      </div>
                      <div className="text-[9px] text-slate-400 font-mono mt-0.5">{currentTime}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: OFFICIAL PAYMENT RECEIPT */}
            {activeTab === 'RECEIPT' && (
              <div className="p-5 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-3 font-sans animate-in fade-in duration-150 text-xs">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">Tax Invoice & Statutory Receipt</h4>
                    <span className="text-[10px] text-slate-500 font-mono">Invoice: INV-{Date.now().toString().slice(-6)} • SAC: 998311</span>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full flex items-center gap-1 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" /> PAID VIA UPI
                  </span>
                </div>

                <div className="space-y-2 text-slate-600">
                  <div className="flex justify-between">
                    <span>State Stamp Duty ({document.state}):</span>
                    <span className="font-bold text-slate-900 font-mono">{formatINR(statutoryDuty)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>StockHolding CRA Rail Issuance Fee:</span>
                    <span className="font-bold text-slate-900 font-mono">₹{craRailFee}.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>UIDAI Aadhaar eSign & DSC ({document.parties.length} Signatories):</span>
                    <span className="font-bold text-slate-900 font-mono">₹{esignFee}.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mudrank Legal Automation & Dispatch Fee:</span>
                    <span className="font-bold text-slate-900 font-mono">₹{platformFee}.00</span>
                  </div>
                  <div className="flex justify-between border-t border-dashed border-slate-200 pt-1.5">
                    <span>GST (18% on Services):</span>
                    <span className="font-bold text-slate-900 font-mono">₹{gst}.00</span>
                  </div>

                  <div className="flex justify-between text-sm font-extrabold text-slate-950 border-t border-slate-300 pt-2">
                    <span>Total Amount Paid:</span>
                    <span className="font-mono text-emerald-900 text-base">{formatINR(totalPaid)}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Download Sealed PDF */}
                <button
                  type="button"
                  onClick={downloadSealedPdf}
                  className="w-full py-3.5 px-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-2xl text-xs font-bold shadow-2xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-slate-600" />
                  <span>Download Sealed PDF</span>
                </button>

                {/* Draft Another Document */}
                <button
                  type="button"
                  onClick={handleDraftNew}
                  className="w-full py-3.5 px-4 bg-[#064E3B] hover:bg-[#043D2E] text-white rounded-2xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Draft Another Document</span>
                </button>
              </div>

              {/* Inspect Signatures Link */}
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={handleInspectCanvas}
                  className="inline-flex items-center gap-1.5 text-xs text-[#064E3B] hover:text-emerald-900 font-bold hover:underline cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Signatures & Document Canvas</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Curved Green Bottom Banner with Centered Shield Badge */}
        <div className="relative -mt-6 mx-auto w-full flex justify-center pointer-events-none">
          <div className="w-full h-10 bg-[#064E3B] rounded-b-[32px] flex items-center justify-center relative">
            <div className="absolute -top-3 w-10 h-10 rounded-xl bg-[#064E3B] border-2 border-white shadow-md flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
