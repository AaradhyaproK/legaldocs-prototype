'use client';

import React from 'react';
import { LegalDocument } from '@/types';
import { generateLegalDocumentContent } from '@/lib/documentGenerators';
import { EStampCertificateView } from '../estamp/EStampCertificate';
import { maskAadhaar, formatDate } from '@/lib/utils';
import { ShieldCheck, Lock, CheckCircle2, FileText, Stamp } from 'lucide-react';

interface Props {
  document: LegalDocument;
  onOpenStamping?: () => void;
  className?: string;
}

export function DocumentLivePreview({ document, onOpenStamping, className = '' }: Props) {
  const content = generateLegalDocumentContent(document);
  const isStamped = !!document.estamp;
  const isParty1Signed = document.firstParty.isSigned;
  const isParty2Signed = document.secondParty.isSigned;

  return (
    <div id="legal-document-container" className={`space-y-6 ${className}`}>
      {/* Page 1: e-Stamp Certificate if available */}
      {isStamped && document.estamp ? (
        <div id="page-estamp-certificate" className="shadow-2xl rounded-xl overflow-hidden border border-emerald-900/40">
          <div className="bg-emerald-950 text-emerald-300 text-[11px] font-mono px-4 py-1.5 flex items-center justify-between border-b border-emerald-800">
            <span className="flex items-center gap-1.5 font-bold">
              <Stamp className="w-3.5 h-3.5" /> PAGE 1: NON-JUDICIAL E-STAMP CERTIFICATE
            </span>
            <span>{document.estamp.certNumber}</span>
          </div>
          <EStampCertificateView estamp={document.estamp} document={document} />
        </div>
      ) : (
        /* Prompt to attach e-Stamp */
        <div className="p-4 bg-amber-950/40 border border-amber-500/30 rounded-xl text-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
              <Stamp className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-amber-100">No State e-Stamp Affixed Yet</h4>
              <p className="text-xs text-amber-300/80">
                Procure a ₹{document.stampDutyAmount || 100} e-Stamp Certificate to make this document legally admissible under the Indian Stamp Act.
              </p>
            </div>
          </div>
          {onOpenStamping && (
            <button
              type="button"
              onClick={onOpenStamping}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition-colors whitespace-nowrap shadow-md cursor-pointer"
            >
              Buy e-Stamp (₹{document.stampDutyAmount || 100})
            </button>
          )}
        </div>
      )}

      {/* Page 2+: Agreement Legal Document Body */}
      <div
        id="page-agreement-body"
        className="relative bg-[#ffffff] text-slate-900 border border-slate-300 rounded-xl p-8 sm:p-12 shadow-2xl font-serif text-sm leading-relaxed"
        style={{
          boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.3)',
        }}
      >
        {/* Document Header */}
        <div className="text-center border-b-2 border-slate-900 pb-5 mb-6">
          <div className="flex items-center justify-center gap-2 text-slate-500 font-sans text-xs tracking-widest uppercase mb-1">
            <FileText className="w-4 h-4 text-slate-700" /> Legal Instrument No: {document.id}
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-wider text-slate-950 uppercase">
            {content.title}
          </h1>
          <p className="text-xs font-sans text-slate-600 italic mt-1">{content.subTitle}</p>
        </div>

        {/* Preamble */}
        <div className="mb-4 text-justify font-normal">
          <p className="font-semibold">{content.preamble}</p>
        </div>

        {/* Recitals & Parties */}
        <div className="space-y-2 mb-6 bg-slate-50 p-4 rounded-lg border border-slate-200 font-sans text-xs sm:text-[13px] text-slate-800">
          {content.recitals.map((recital, index) => (
            <p key={index} className="leading-relaxed">
              {recital}
            </p>
          ))}
        </div>

        {/* Clauses */}
        <div className="space-y-4 mb-8">
          <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1">
            TERMS, CONDITIONS & MUTUAL COVENANTS
          </h3>
          {content.clauses.map((clause, idx) => (
            <div key={idx} className="space-y-1">
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{clause.title}</h4>
              <p className="text-slate-700 text-xs sm:text-[13px] text-justify leading-relaxed">
                {clause.body}
              </p>
            </div>
          ))}
        </div>

        {/* Closing statement */}
        <div className="pt-4 border-t border-slate-300 text-xs font-sans italic text-slate-600 mb-8">
          {content.closing}
        </div>

        {/* Signatures Matrix (Page 2 bottom / Page 3) */}
        <div className="pt-4 border-t-2 border-slate-900">
          <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-700 mb-4 text-center">
            DIGITAL EXECUTION & VERIFICATION BADGES
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans">
            {/* First Party Signature Block */}
            <div
              className={`p-4 rounded-xl border transition-all ${
                isParty1Signed
                  ? 'bg-emerald-50/70 border-emerald-600/50'
                  : 'bg-slate-50 border-dashed border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-slate-600 uppercase">
                  First Party ({document.firstParty.label})
                </span>
                {isParty1Signed && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" /> eSign Verified
                  </span>
                )}
              </div>

              <div className="font-bold text-sm text-slate-900 mb-1">{document.firstParty.name}</div>
              <div className="text-xs text-slate-500 mb-3">
                Aadhaar: {maskAadhaar(document.firstParty.aadhaar)}
              </div>

              {isParty1Signed && document.firstParty.signDetails ? (
                <div className="p-2.5 bg-white rounded-lg border border-emerald-200 text-[10px] font-mono text-emerald-950 space-y-1 shadow-inner">
                  <div className="flex items-center gap-1 font-bold text-emerald-800">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    UIDAI eSign (X.509 Certificate)
                  </div>
                  <div>Cert Serial: {document.firstParty.signDetails.certSerial}</div>
                  <div>CA: C-DAC Licensed Authority (CCA)</div>
                  <div>Time: {formatDate(document.firstParty.signedAt || '')}</div>
                  <div className="text-[9px] text-slate-500 truncate">
                    SHA-256: {document.firstParty.signDetails.hash}
                  </div>
                </div>
              ) : (
                <div className="py-4 text-center text-xs text-slate-400 font-sans italic">
                  [ Pending Digital Signature ]
                </div>
              )}
            </div>

            {/* Second Party Signature Block */}
            <div
              className={`p-4 rounded-xl border transition-all ${
                isParty2Signed
                  ? 'bg-emerald-50/70 border-emerald-600/50'
                  : 'bg-slate-50 border-dashed border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-slate-600 uppercase">
                  Second Party ({document.secondParty.label})
                </span>
                {isParty2Signed && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" /> eSign Verified
                  </span>
                )}
              </div>

              <div className="font-bold text-sm text-slate-900 mb-1">{document.secondParty.name}</div>
              <div className="text-xs text-slate-500 mb-3">
                Aadhaar: {maskAadhaar(document.secondParty.aadhaar)}
              </div>

              {isParty2Signed && document.secondParty.signDetails ? (
                <div className="p-2.5 bg-white rounded-lg border border-emerald-200 text-[10px] font-mono text-emerald-950 space-y-1 shadow-inner">
                  <div className="flex items-center gap-1 font-bold text-emerald-800">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    UIDAI eSign (X.509 Certificate)
                  </div>
                  <div>Cert Serial: {document.secondParty.signDetails.certSerial}</div>
                  <div>CA: C-DAC Licensed Authority (CCA)</div>
                  <div>Time: {formatDate(document.secondParty.signedAt || '')}</div>
                  <div className="text-[9px] text-slate-500 truncate">
                    SHA-256: {document.secondParty.signDetails.hash}
                  </div>
                </div>
              ) : (
                <div className="py-4 text-center text-xs text-slate-400 font-sans italic">
                  [ Pending Digital Signature ]
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
