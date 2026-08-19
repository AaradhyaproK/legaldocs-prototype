'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck, Scale, CheckCircle2 } from 'lucide-react';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is a digitally e-Stamped and Aadhaar eSigned agreement legally valid in Indian Courts?',
      a: 'Yes, absolutely. Under Section 3A and Section 5 of the Information Technology Act, 2000, digital signatures backed by licensed Certifying Authorities (C-DAC) hold the same legal status as wet-ink physical signatures. Furthermore, our tamper-proof SHA-256 digital audit trail certificate satisfies Section 65B of the Indian Evidence Act, 1872 for complete judicial admissibility.',
    },
    {
      q: 'How does the State Government e-Stamp procurement work?',
      a: 'Mudrank integrates directly with the Central Record Keeping Agency (StockHolding Corporation of India - SHCIL) and State Treasury rails. When you procure an e-Stamp, an authentic Non-Judicial e-Stamp Certificate with a Government Reference Number (GRN) and scannable verification barcode is issued and attached as Page 1 of your instrument.',
    },
    {
      q: 'Is Aadhaar OTP eSign safe? Does Mudrank store my Aadhaar number or biometrics?',
      a: 'No biometric data or Aadhaar numbers are ever stored on our servers. The authentication is performed directly against UIDAI’s secure gateway via C-DAC licensed ESPs. We are fully compliant with the Digital Personal Data Protection (DPDP) Act, 2023.',
    },
    {
      q: 'Can multiple parties sign from different cities/countries?',
      a: 'Yes! Mudrank’s multi-party engine allows landlords, tenants, company directors, and witnesses in different locations to sign asynchronously via SMS/Email notifications in under 60 seconds each.',
    },
    {
      q: 'Can I upload my own custom legal draft or scanned deed pages?',
      a: 'Yes. With the "Custom / Blank Drafter" mode, you can write or paste your bespoke covenants, or upload Front & Back sides of your pre-drafted legal documents. Mudrank will attach the e-Stamp certificate and cryptographic signatures seamlessly.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-8 bg-[#F4F5F7] font-sans">
      <div className="max-w-[900px] mx-auto space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-800 font-bold">
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Legal Validity & Security Assurances
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Everything you need to know about statutory compliance and judicial enforceability.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:text-emerald-800 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-700' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 font-normal">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
