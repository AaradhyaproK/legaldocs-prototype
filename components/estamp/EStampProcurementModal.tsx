'use client';

import React, { useState, useEffect } from 'react';
import { LegalDocument, EStampCertificate } from '@/types';
import { INDIAN_STATES } from '@/lib/sampleData';
import { formatINR } from '@/lib/utils';
import { ShieldCheck, CheckCircle2, Loader2, Sparkles, Building2, AlertCircle } from 'lucide-react';
import { useToast } from '../ui/Toast';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  document: LegalDocument;
  onStampSuccess: (estamp: EStampCertificate) => void;
}

export function EStampProcurementModal({ isOpen, onClose, document, onStampSuccess }: Props) {
  const { showToast } = useToast();
  const [selectedState, setSelectedState] = useState(document.state || 'Karnataka');
  const [selectedDuty, setSelectedDuty] = useState(document.stampDutyAmount || 100);
  const [isLoading, setIsLoading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const steps = [
    'Handshaking with State Treasury & StockHolding CRA Gateway...',
    'Generating Government Reference Number (GRN) & Challan...',
    'Affixing Digital Security Barcode & Certificate Serialization...',
  ];

  useEffect(() => {
    if (document.state) setSelectedState(document.state);
    if (document.stampDutyAmount) setSelectedDuty(document.stampDutyAmount);
  }, [document]);

  if (!isOpen) return null;

  const handleProcureStamp = async () => {
    setIsLoading(true);
    setStepIndex(0);

    const stepInterval = setInterval(() => {
      setStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 600);

    try {
      const res = await fetch('/api/estamp/procure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: selectedState,
          stampDutyAmount: selectedDuty,
          firstPartyName: document.firstParty.name,
          secondPartyName: document.secondParty.name,
          docTitle: document.title,
        }),
      });

      const data = await res.json();
      clearInterval(stepInterval);

      if (data.success && data.estamp) {
        showToast({
          title: 'e-Stamp Procured Successfully! 📜',
          description: `Issued Certificate ${data.estamp.certNumber} with GRN ${data.estamp.grnNumber}. Page 1 attached.`,
          type: 'success',
        });
        onStampSuccess(data.estamp);
        onClose();
      } else {
        showToast({
          title: 'Procurement Failed',
          description: data.error || 'Failed to connect to treasury rail.',
          type: 'error',
        });
      }
    } catch (err) {
      clearInterval(stepInterval);
      showToast({
        title: 'Network Error',
        description: 'Failed to contact e-Stamp API endpoint.',
        type: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 text-white rounded-2xl max-w-lg w-full p-6 shadow-2xl overflow-hidden relative">
        {/* Glowing backdrop accent */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-5">
          <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-100 flex items-center gap-2">
              Procure State e-Stamp Paper
              <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">
                SHCIL Rail v2.4
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Automated digital stamping under State Stamp Act & Indian Registration Act
            </p>
          </div>
        </div>

        {/* Configuration Section */}
        {!isLoading ? (
          <div className="space-y-4">
            {/* State selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Executing Jurisdiction (State / UT)
              </label>
              <select
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  const st = INDIAN_STATES.find((s) => s.name === e.target.value);
                  if (st) setSelectedDuty(st.stampDuty);
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s.code} value={s.name}>
                    {s.name} (Std: ₹{s.stampDuty})
                  </option>
                ))}
              </select>
            </div>

            {/* Stamp Duty Value Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Stamp Duty Value
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[100, 500].map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setSelectedDuty(amount)}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                      selectedDuty === amount
                        ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300 ring-1 ring-emerald-500'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-base">{formatINR(amount)}</div>
                      <div className="text-[10px] opacity-80">
                        {amount === 100 ? 'Standard Agreements' : 'Commercial & Affidavits'}
                      </div>
                    </div>
                    {selectedDuty === amount && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Breakdown card */}
            <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-400">
                <span>First Party (Purchaser):</span>
                <span className="text-slate-200 font-medium">{document.firstParty.name}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Second Party:</span>
                <span className="text-slate-200 font-medium">{document.secondParty.name}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Article Code:</span>
                <span className="text-slate-200">Article 35 (Lease / Agreement)</span>
              </div>
              <div className="flex justify-between text-slate-400 pt-1.5 border-t border-slate-800 font-semibold">
                <span className="text-emerald-400">Govt Stamp Duty:</span>
                <span className="text-emerald-400 font-bold">{formatINR(selectedDuty)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleProcureStamp}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-sm shadow-lg shadow-emerald-900/40 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Procure e-Stamp ({formatINR(selectedDuty)})
              </button>
            </div>
          </div>
        ) : (
          /* Loading & Treasury Rail Simulation */
          <div className="py-8 px-4 text-center space-y-6">
            <div className="relative w-16 h-16 mx-auto">
              <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping" />
              <div className="relative w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 flex items-center justify-center text-emerald-400">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
            </div>

            <div>
              <h4 className="font-bold text-base text-slate-100 mb-1">
                Communicating with Stock Holding CRA
              </h4>
              <p className="text-xs text-slate-400">Please wait while the state treasury stamps the document...</p>
            </div>

            {/* Progress indicators */}
            <div className="space-y-2 text-left max-w-sm mx-auto">
              {steps.map((text, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2.5 text-xs p-2 rounded-lg transition-all ${
                    idx < stepIndex
                      ? 'text-emerald-400 bg-emerald-950/40 border border-emerald-800/40'
                      : idx === stepIndex
                      ? 'text-amber-300 bg-amber-950/40 border border-amber-800/40 font-medium'
                      : 'text-slate-600 opacity-50'
                  }`}
                >
                  {idx < stepIndex ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : idx === stepIndex ? (
                    <Loader2 className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-slate-700 shrink-0" />
                  )}
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
