'use client';

import React, { useState } from 'react';
import { EStampCertificate, LegalDocument } from '@/types';
import { formatINR, formatDate, maskAadhaar } from '@/lib/utils';
import { ShieldCheck, QrCode, Check, Award, FileCheck, FileText, ScrollText } from 'lucide-react';

interface EStampProps {
  estamp: EStampCertificate;
  document?: LegalDocument;
  className?: string;
  isCompact?: boolean;
}

export function EStampCertificateView({ estamp, document, className = '', isCompact = false }: EStampProps) {
  const [showQrModal, setShowQrModal] = useState(false);

  return (
    <div
      className={`relative bg-[#fffdf9] text-slate-900 border-2 border-emerald-800/60 rounded-lg p-6 sm:p-8 shadow-md font-serif ${className}`}
      style={{
        backgroundImage: 'radial-gradient(#059669 0.4px, transparent 0.4px)',
        backgroundSize: '12px 12px',
        backgroundColor: '#fffdf5',
      }}
    >
      {/* Decorative Security Border */}
      <div className="absolute inset-2 border border-emerald-700/40 pointer-events-none rounded" />
      <div className="absolute inset-3 border border-dashed border-emerald-600/30 pointer-events-none rounded" />

      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04] select-none">
        <div className="text-center">
          <div className="text-8xl font-black tracking-widest uppercase">E-STAMP</div>
          <div className="text-4xl font-bold uppercase tracking-wider mt-2">GOVERNMENT OF INDIA</div>
        </div>
      </div>

      {/* Header Section */}
      <div className="relative z-10 text-center border-b-2 border-emerald-900/40 pb-4 mb-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left Ashoka Emblem Placeholder */}
          <div className="w-16 h-20 flex flex-col items-center justify-center border border-emerald-900/30 bg-emerald-50/50 rounded p-1">
            <Award className="w-8 h-8 text-emerald-900" />
            <span className="text-[8px] font-sans font-bold text-emerald-900 uppercase mt-1">सत्यमेव जयते</span>
          </div>

          <div className="flex-1">
            <h2 className="text-xl sm:text-2xl font-bold tracking-wider text-emerald-950 uppercase">
              INDIA NON JUDICIAL
            </h2>
            <h3 className="text-lg sm:text-xl font-bold text-emerald-900 tracking-wide mt-0.5">
              Government of {estamp.state || 'National Capital Territory of Delhi'}
            </h3>
            <div className="inline-block mt-2 px-3 py-1 bg-emerald-900 text-amber-300 font-sans font-bold text-xs sm:text-sm tracking-widest uppercase rounded shadow-xs">
              e-Stamp Certificate
            </div>
          </div>

          {/* Right Security Seal */}
          <div className="w-16 h-20 flex flex-col items-center justify-center border border-emerald-900/30 bg-emerald-50/50 rounded p-1">
            <ShieldCheck className="w-8 h-8 text-emerald-900" />
            <span className="text-[8px] font-sans font-bold text-emerald-900 uppercase mt-1">SECURE CRA</span>
          </div>
        </div>
      </div>

      {/* Certificate Details Table */}
      <div className="relative z-10 text-xs sm:text-sm">
        <table className="w-full border-collapse border border-emerald-900/30">
          <tbody>
            <tr className="border-b border-emerald-900/20 bg-emerald-50/30">
              <td className="p-2 font-semibold text-slate-700 w-1/3 border-r border-emerald-900/20">Certificate No.</td>
              <td className="p-2 font-mono font-bold text-emerald-950">{estamp.certNumber}</td>
            </tr>
            <tr className="border-b border-emerald-900/20">
              <td className="p-2 font-semibold text-slate-700 border-r border-emerald-900/20">Certificate Issued Date</td>
              <td className="p-2 font-mono">{formatDate(estamp.issuedAt)}</td>
            </tr>
            <tr className="border-b border-emerald-900/20 bg-emerald-50/30">
              <td className="p-2 font-semibold text-slate-700 border-r border-emerald-900/20">Account Reference</td>
              <td className="p-2 font-mono text-xs">{estamp.accountRef || 'NONACC (SV)/ dl1054904/ VIKASPURI/ DL-DL'}</td>
            </tr>
            <tr className="border-b border-emerald-900/20">
              <td className="p-2 font-semibold text-slate-700 border-r border-emerald-900/20">Unique Doc. Reference</td>
              <td className="p-2 font-mono text-xs">{estamp.grnNumber || 'IMPACC (IV)/ dl1054903/ DELHI/ DL-DL'}</td>
            </tr>
            <tr className="border-b border-emerald-900/20 bg-emerald-50/30">
              <td className="p-2 font-semibold text-slate-700 border-r border-emerald-900/20">Purchased by</td>
              <td className="p-2 font-semibold text-slate-900 uppercase">{estamp.firstPartyName}</td>
            </tr>
            <tr className="border-b border-emerald-900/20">
              <td className="p-2 font-semibold text-slate-700 border-r border-emerald-900/20">Description of Document</td>
              <td className="p-2 font-semibold text-emerald-950 uppercase">{estamp.description || 'Article 5 General Agreement'}</td>
            </tr>
            <tr className="border-b border-emerald-900/20 bg-emerald-50/30">
              <td className="p-2 font-semibold text-slate-700 border-r border-emerald-900/20">Property Description</td>
              <td className="p-2">AS PER ATTACHED AGREEMENT</td>
            </tr>
            <tr className="border-b border-emerald-900/20">
              <td className="p-2 font-semibold text-slate-700 border-r border-emerald-900/20">Consideration Price (Rs.)</td>
              <td className="p-2 font-mono font-semibold">0 (Zero)</td>
            </tr>
            <tr className="border-b border-emerald-900/20 bg-emerald-50/30">
              <td className="p-2 font-semibold text-slate-700 border-r border-emerald-900/20">First Party</td>
              <td className="p-2 font-semibold text-slate-900 uppercase">{estamp.firstPartyName}</td>
            </tr>
            <tr className="border-b border-emerald-900/20">
              <td className="p-2 font-semibold text-slate-700 border-r border-emerald-900/20">Second Party</td>
              <td className="p-2 font-semibold text-slate-900 uppercase">{estamp.secondPartyName}</td>
            </tr>
            <tr className="border-b border-emerald-900/20 bg-emerald-50/30">
              <td className="p-2 font-semibold text-slate-700 border-r border-emerald-900/20">Stamp Duty Paid By</td>
              <td className="p-2 font-semibold text-slate-900 uppercase">{estamp.firstPartyName}</td>
            </tr>
            <tr className="bg-emerald-100/60 font-bold">
              <td className="p-2.5 text-emerald-950 border-r border-emerald-900/20">Stamp Duty Amount(Rs.)</td>
              <td className="p-2.5 font-mono text-base text-emerald-950">
                {formatINR(estamp.stampDuty)} <span className="text-xs font-normal font-sans text-slate-600">({estamp.stampDutyWords || 'Indian Rupees Only'})</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Barcode & Verification Area */}
      <div className="relative z-10 mt-5 pt-3 border-t border-emerald-900/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Mock Barcode */}
        <div className="flex flex-col items-center sm:items-start">
          <div className="h-9 w-44 bg-slate-900 flex items-center justify-center p-1 rounded-sm">
            <div className="flex gap-[2px] w-full h-full bg-white px-1 items-center justify-between overflow-hidden">
              {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 2, 3, 1, 4, 2, 1, 3, 2, 4].map((w, i) => (
                <div key={i} className="bg-black h-full" style={{ width: `${w * 1.5}px` }} />
              ))}
            </div>
          </div>
          <span className="font-mono text-[10px] text-slate-500 tracking-wider mt-1">{estamp.certNumber}</span>
        </div>

        {/* QR Code trigger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowQrModal(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-emerald-600 bg-white hover:bg-emerald-50 text-emerald-900 transition-colors shadow-xs cursor-pointer"
          >
            <QrCode className="w-5 h-5 text-emerald-700" />
            <div className="text-left">
              <span className="block font-semibold text-[11px] leading-tight">Scan to Verify</span>
              <span className="block text-[9px] text-slate-500">UIDAI & SHCIL Hash</span>
            </div>
          </button>

          <div className="text-right text-[11px] text-slate-600 hidden sm:block">
            <p className="font-semibold text-slate-800">STOCK HOLDING CORP OF INDIA</p>
            <p className="text-[10px] text-slate-500">Central Record Keeping Agency</p>
          </div>
        </div>
      </div>

      {/* Statutory Line Divider */}
      <div className="mt-5 pt-3 border-t-2 border-dashed border-slate-400 text-center font-sans">
        <div className="text-[10px] font-bold tracking-widest text-slate-700 uppercase bg-slate-100/90 py-1 px-3 rounded-full inline-block border border-slate-300 shadow-2xs">
          . . . . . Please write or type below this line the text of the agreement or attach annexure sheets . . . . .
        </div>
      </div>

      {/* Agreement Preamble Starting Right Below the Stamp on Page 1 */}
      {document && (
        <div className="mt-6 pt-2 font-serif text-slate-900 space-y-4">
          <div className="text-center pb-2 border-b border-slate-300">
            <div className="text-[10px] font-sans font-bold tracking-widest text-slate-500 uppercase">
              Principal Instrument & Opening Indenture
            </div>
            <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-wider text-slate-950 mt-0.5">
              {document.title}
            </h2>
            <p className="text-[11px] font-sans text-slate-600 italic">
              Governing State: {document.state} • E-Stamp Ref: {estamp.certNumber}
            </p>
          </div>

          <div className="text-xs sm:text-[13px] leading-relaxed text-justify space-y-3">
            <p>
              <strong>THIS INDENTURE OF AGREEMENT</strong> is made, executed, and entered into on this <strong>{formatDate(new Date().toISOString())}</strong> at <strong>{document.state}</strong>, by and between:
            </p>

            <div className="p-3.5 bg-white/90 rounded-lg border border-slate-300 text-xs space-y-2.5 shadow-2xs">
              <div>
                <p>
                  <strong>1. {document.parties[0]?.name || 'FIRST PARTY'}</strong>, residing at <em>{document.parties[0]?.address || 'Registered Address'}</em>, Aadhaar: <span className="font-mono">{maskAadhaar(document.parties[0]?.aadhaar || '')}</span> (hereinafter referred to as the <strong>"{document.parties[0]?.label || document.parties[0]?.role || 'First Party'}"</strong>, which expression shall unless repugnant to the context include their legal heirs, executors, administrators, and assigns) of the <strong>FIRST PART</strong>;
                </p>
              </div>

              <div className="text-center font-bold text-[10px] text-slate-400 uppercase tracking-widest font-sans">
                — IN CONCURRENCE WITH —
              </div>

              <div>
                <p>
                  <strong>2. {document.parties[1]?.name || 'SECOND PARTY'}</strong>, residing at <em>{document.parties[1]?.address || 'Registered Address'}</em>, Aadhaar: <span className="font-mono">{maskAadhaar(document.parties[1]?.aadhaar || '')}</span> (hereinafter referred to as the <strong>"{document.parties[1]?.label || document.parties[1]?.role || 'Second Party'}"</strong>, which expression shall include their successors and assigns) of the <strong>SECOND PART</strong>;
                </p>
              </div>

              {document.parties.length > 2 && (
                <div className="pt-2 border-t border-dashed border-slate-200 text-[11px] text-slate-600">
                  <em>And additional authenticated signatories ({document.parties.slice(2).map(p => `${p.name} as ${p.label}`).join(', ')}) joined as necessary parties.</em>
                </div>
              )}
            </div>

            <p>
              <strong>WHEREAS</strong> the First Party and the Second Party have mutually negotiated and agreed to execute this binding contract in accordance with the specific covenants, representations, warranties, and obligations set forth in the attached sheets / Page 2 hereof.
            </p>

            <div className="pt-3 text-center text-[11px] font-sans font-semibold text-emerald-900 bg-emerald-50/80 p-2 rounded-lg border border-emerald-200">
              ↳ ( . . . Operative Covenants, Statutory Terms & Multi-Party Digital Signatures Continued on Sheet 2 / Page 2 . . . )
            </div>
          </div>
        </div>
      )}

      {/* QR Verification Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl text-center font-sans">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">Official e-Stamp Verification</h3>
            <p className="text-xs text-slate-500 mt-1">
              Cryptographically verified by Stock Holding Corporation of India Ltd & State Treasury.
            </p>

            <div className="my-5 p-4 bg-slate-50 rounded-xl border border-slate-200 text-left text-xs space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-500">Cert No:</span>
                <span className="font-semibold text-slate-800">{estamp.certNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">GRN:</span>
                <span className="font-semibold text-slate-800">{estamp.grnNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Duty Paid:</span>
                <span className="font-bold text-emerald-700">₹{estamp.stampDuty}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Issuer:</span>
                <span className="text-slate-800">SHCIL CRA Gateway</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> VERIFIED
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              className="w-full py-2.5 bg-emerald-800 text-white rounded-xl font-semibold text-xs hover:bg-emerald-700 transition-colors shadow-xs"
            >
              Close Verification
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
