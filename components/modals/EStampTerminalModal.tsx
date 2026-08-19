'use client';

import React, { useState } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { INDIAN_STATES } from '@/lib/sampleData';
import { formatINR } from '@/lib/utils';
import { 
  Building2, Terminal, Loader2, CheckCircle2, 
  Sparkles, X, ShieldCheck, Award, QrCode, 
  Receipt, CreditCard, Smartphone, Check, ArrowRight, Shield 
} from 'lucide-react';

export function EStampTerminalModal() {
  const { 
    document, 
    isStampingModalOpen, 
    setIsStampingModalOpen, 
    procureStamp,
    retailPrice 
  } = useDocument();

  const [selectedState, setSelectedState] = useState(document.state || 'Maharashtra');
  const [selectedDuty, setSelectedDuty] = useState(document.stampDutyAmount || 500);
  const [activeStage, setActiveStage] = useState<'BILL_AND_PAYMENT' | 'PROCESSING_TREASURY' | 'COMPLETED'>('BILL_AND_PAYMENT');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'UPI_QR' | 'UPI_APP' | 'CARD'>('UPI_QR');
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  if (!isStampingModalOpen) return null;

  // Bill computations dynamically driven by party count
  const partiesCount = document.parties?.length || 2;
  const esignPerSignerFee = 20; // UIDAI + C-DAC ESP fee per party
  const baseSignersCovered = 2;
  const extraSignersCount = Math.max(0, partiesCount - baseSignersCovered);
  const extraEsignFee = extraSignersCount * esignPerSignerFee;
  const totalEsignInfraFee = partiesCount * esignPerSignerFee;

  const stampDutyAmount = selectedDuty;
  const basePlatformFee = retailPrice || 399; // Platform legal drafting & service
  const platformFeeWithExtraSigners = basePlatformFee + extraEsignFee;
  const estampCRAInfraFee = 35; // StockHolding CRA Gateway
  const deliveryInfraFee = 5; // WhatsApp + SMS OTP
  const gstAmount = Math.round(platformFeeWithExtraSigners * 0.18); // 18% GST on platform services
  const totalPayable = stampDutyAmount + platformFeeWithExtraSigners + gstAmount;

  const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

  const handleSimulatePaymentAndProcure = async () => {
    setActiveStage('PROCESSING_TREASURY');
    setLogs([]);
    setProgress(15);

    const appendLog = (msg: string) => {
      setLogs((prev) => [...prev, msg]);
    };

    appendLog(`[PAYMENT_VERIFIED] ₹${totalPayable} received via UPI Gateway (Txn: UPI-${Date.now()})...`);
    appendLog(`[TAX_INVOICE] Generated Invoice ${invoiceNumber} (SAC: 998311 - Legal Automation with ${partiesCount} Signatories).`);

    setTimeout(() => {
      setProgress(40);
      appendLog(`[SHCIL/TREASURY_GATEWAY] Authenticating with ${selectedState} State Treasury CRA...`);
    }, 500);

    setTimeout(() => {
      setProgress(70);
      const randomGrn = `GRN-${Math.floor(1000000000 + Math.random() * 9000000000)}`;
      appendLog(`[GRN_GENERATED] Unique Govt Reference: ${randomGrn} | Duty Paid: ${formatINR(selectedDuty)}`);
    }, 1000);

    setTimeout(() => {
      setProgress(90);
      appendLog(`[STAMP_ATTACHED] Embedding X.509 cryptographic watermark & 2D verification barcode...`);
    }, 1500);

    const success = await procureStamp(selectedState, selectedDuty);

    setTimeout(() => {
      setProgress(100);
      if (success) {
        appendLog(`[SUCCESS] Certificate serialized and attached as Page 1.`);
        setActiveStage('COMPLETED');
        setTimeout(() => {
          setIsStampingModalOpen(false);
          setActiveStage('BILL_AND_PAYMENT');
        }, 1000);
      } else {
        appendLog(`[ERROR] State treasury rail timed out.`);
      }
    }, 1900);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl max-w-2xl w-full p-6 shadow-2xl relative overflow-hidden font-sans max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl border border-emerald-200 shadow-xs">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-slate-900">
                  {activeStage === 'BILL_AND_PAYMENT' ? 'Checkout & Itemized Tax Invoice' : 'Government Treasury e-Stamp Gateway'}
                </h3>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-full font-mono font-bold">
                  Instant UPI
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Statutory Non-Judicial Stamping + Platform Service & Execution for {partiesCount} Signatories
              </p>
            </div>
          </div>

          {activeStage === 'BILL_AND_PAYMENT' && (
            <button
              type="button"
              onClick={() => setIsStampingModalOpen(false)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* STAGE 1: Itemized Bill Breakdown & UPI QR Payment */}
        {activeStage === 'BILL_AND_PAYMENT' && (
          <div className="space-y-4 overflow-y-auto pr-1 flex-1">
            {/* State & Duty Configuration Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Jurisdiction (State / UT)
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => {
                    setSelectedState(e.target.value);
                    const st = INDIAN_STATES.find((s) => s.name === e.target.value);
                    if (st) setSelectedDuty(st.stampDuty);
                  }}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s.code} value={s.name}>
                      {s.name} (Duty: ₹{s.stampDuty})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Face Value Stamp Duty
                </label>
                <div className="flex gap-2">
                  {[100, 500].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setSelectedDuty(amt)}
                      className={`flex-1 py-1.5 px-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        selectedDuty === amt
                          ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                          : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {formatINR(amt)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Split Screen Grid: Itemized Bill (Left) + Dynamic UPI QR Payment (Right) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              {/* Itemized Bill (7 Columns) */}
              <div className="md:col-span-7 bg-slate-50/80 rounded-2xl p-4 border border-slate-200 space-y-3 font-sans text-xs">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block">TAX INVOICE #{invoiceNumber}</span>
                    <span className="font-bold text-slate-900">mudrank.in Technologies (SNAB Innovations)</span>
                  </div>
                  <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">
                    SAC: 998311
                  </span>
                </div>

                {/* Line Items Table */}
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between py-1 border-b border-dashed border-slate-200">
                    <span className="text-slate-600 font-sans">1. Govt Stamp Duty (100% Pass-Through, {selectedState}):</span>
                    <span className="text-slate-900 font-bold">{formatINR(stampDutyAmount)}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-dashed border-slate-200">
                    <span className="text-slate-600 font-sans">2. CRA Rail & Treasury Issuance Fee (SHCIL):</span>
                    <span className="text-slate-900">{formatINR(estampCRAInfraFee)}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-dashed border-slate-200">
                    <span className="text-slate-600 font-sans">
                      3. Aadhaar eSign & DSC ({partiesCount} Signator{partiesCount === 1 ? 'y' : 'ies'} @ ₹20):
                    </span>
                    <span className="text-slate-900">{formatINR(totalEsignInfraFee)}</span>
                  </div>
                  {extraSignersCount > 0 && (
                    <div className="flex justify-between py-1 border-b border-dashed border-slate-200 text-emerald-800 bg-emerald-50/50 px-1 rounded">
                      <span className="font-sans text-[10px]">↳ Additional Signatories Fee ({extraSignersCount} extra @ ₹20):</span>
                      <span className="font-bold">+{formatINR(extraEsignFee)}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-1 border-b border-dashed border-slate-200">
                    <span className="text-slate-600 font-sans">4. Legal Drafting & Automation Service:</span>
                    <span className="text-emerald-800 font-bold">{formatINR(basePlatformFee)}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-dashed border-slate-200 text-slate-500">
                    <span className="font-sans">5. GST @ 18% (on Platform Services):</span>
                    <span>{formatINR(gstAmount)}</span>
                  </div>
                </div>

                {/* Total Row */}
                <div className="pt-2 border-t-2 border-slate-300 flex justify-between items-center text-sm font-bold text-slate-900">
                  <span>Total Amount Payable:</span>
                  <span className="text-emerald-800 font-mono text-base">{formatINR(totalPayable)}</span>
                </div>

                <div className="text-[10px] text-slate-400 flex items-center gap-1 font-sans">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Includes official SHCIL Treasury Challan receipt & UIDAI eSign certificate.
                </div>
              </div>

              {/* Dynamic UPI QR Code & Instant Pay (5 Columns) */}
              <div className="md:col-span-5 bg-white rounded-2xl p-4 border border-slate-200 flex flex-col items-center justify-between text-center space-y-3 shadow-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Scan UPI QR to Pay
                  </span>
                  <span className="text-xs font-bold text-slate-900">{formatINR(totalPayable)}</span>
                </div>

                {/* Simulated Dynamic UPI QR Code Box */}
                <div className="relative p-3 bg-white border-2 border-slate-900 rounded-2xl shadow-sm">
                  {/* Mock QR Matrix */}
                  <div className="w-32 h-32 bg-slate-900 flex items-center justify-center p-2 rounded-lg">
                    <div className="grid grid-cols-6 gap-1 w-full h-full bg-white p-1 rounded">
                      {[1,0,1,1,0,1, 0,1,0,0,1,0, 1,1,1,1,0,1, 1,0,0,1,1,1, 0,1,1,0,1,0, 1,0,1,1,0,1].map((val, idx) => (
                        <div
                          key={idx}
                          className={`rounded-xs ${val === 1 ? 'bg-slate-950' : 'bg-white'}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Brand Center Badge */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-7 h-7 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-[9px] shadow-md border-2 border-white">
                      ₹
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-mono">
                  <span>GPay</span> • <span>PhonePe</span> • <span>Paytm</span> • <span>BHIM</span>
                </div>

                {/* 1-Click Payment Confirmation Trigger */}
                <button
                  type="button"
                  onClick={handleSimulatePaymentAndProcure}
                  className="w-full py-2.5 px-4 bg-gradient-to-r from-emerald-800 to-teal-700 hover:from-emerald-700 hover:to-teal-600 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Simulate Pay {formatINR(totalPayable)}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: Treasury Rail Live Stream */}
        {activeStage === 'PROCESSING_TREASURY' && (
          <div className="space-y-4 py-4 flex-1">
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200">
              <div
                className="bg-emerald-700 h-full transition-all duration-300 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-emerald-300 min-h-[180px] space-y-1.5 overflow-y-auto shadow-inner">
              <div className="flex items-center gap-2 text-slate-400 text-[11px] pb-1.5 border-b border-slate-800">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>treasury-rail-session-active</span>
              </div>
              {logs.map((line, idx) => (
                <div key={idx} className="text-[11px] leading-relaxed">
                  {line}
                </div>
              ))}
              <div className="flex items-center gap-1 text-emerald-300 animate-pulse text-[11px]">
                <span>&gt;</span>
                <span className="w-2 h-3.5 bg-emerald-400 inline-block" />
              </div>
            </div>
          </div>
        )}

        {/* STAGE 3: Completed */}
        {activeStage === 'COMPLETED' && (
          <div className="py-8 text-center space-y-3 flex-1 flex flex-col justify-center items-center">
            <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-700 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900">Payment & e-Stamping Confirmed!</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Certificate serialized by {selectedState} Treasury and attached as Page 1.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
