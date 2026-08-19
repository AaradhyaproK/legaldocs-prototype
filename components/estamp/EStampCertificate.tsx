'use client';

import React, { useState } from 'react';
import { EStampCertificate } from '@/types';
import { formatINR } from '@/lib/utils';
import { ShieldCheck, QrCode, Check, Award, FileCheck } from 'lucide-react';

interface EStampProps {
  estamp: EStampCertificate;
  className?: string;
  isCompact?: boolean;
}

export function EStampCertificateView({ estamp, className = '', isCompact = false }: EStampProps) {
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
            <h3 className="text-base sm:text-lg font-bold text-slate-800 uppercase tracking-wide mt-0.5">
              {estamp.state.toUpperCase().includes('GOVERNMENT') ? estamp.state.toUpperCase() : `GOVERNMENT OF ${estamp.state.toUpperCase()}`}
            </h3>
            <div className="inline-block bg-emerald-900 text-amber-300 font-sans text-xs sm:text-sm font-semibold tracking-widest px-4 py-0.5 rounded-full mt-1 uppercase">
              e-Stamp Certificate
            </div>
          </div>

          {/* Right Security Seal */}
          <div className="w-16 h-20 flex flex-col items-center justify-center border border-emerald-900/30 bg-emerald-50/50 rounded p-1">
            <ShieldCheck className="w-8 h-8 text-emerald-800" />
            <span className="text-[8px] font-sans font-bold text-emerald-900 uppercase mt-1">SHCIL VERIFIED</span>
          </div>
        </div>
      </div>

      {/* Certificate Table Details */}
      <div className="relative z-10 font-sans text-xs sm:text-sm border border-slate-300 bg-white/90 rounded shadow-inner overflow-hidden mb-5">
        <table className="w-full border-collapse">
          <tbody>
            <tr className="border-b border-slate-200">
              <td className="w-1/3 p-2 sm:p-2.5 font-semibold text-slate-700 bg-slate-50 border-r border-slate-200">
                Certificate No.
              </td>
              <td className="p-2 sm:p-2.5 font-mono font-bold text-emerald-900 flex items-center justify-between">
                <span>{estamp.certNumber}</span>
                <span className="text-[10px] text-emerald-700 bg-emerald-100 font-sans px-2 py-0.5 rounded font-medium">
                  Active & Valid
                </span>
              </td>
            </tr>
            <tr className="border-b border-slate-200">
              <td className="p-2 sm:p-2.5 font-semibold text-slate-700 bg-slate-50 border-r border-slate-200">
                Certificate Issued Date
              </td>
              <td className="p-2 sm:p-2.5 text-slate-900">
                {new Date(estamp.issuedAt).toLocaleString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                })}
              </td>
            </tr>
            <tr className="border-b border-slate-200">
              <td className="p-2 sm:p-2.5 font-semibold text-slate-700 bg-slate-50 border-r border-slate-200">
                Account Reference
              </td>
              <td className="p-2 sm:p-2.5 font-mono text-slate-800">{estamp.accountRef}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <td className="p-2 sm:p-2.5 font-semibold text-slate-700 bg-slate-50 border-r border-slate-200">
                Govt. Reference No. (GRN)
              </td>
              <td className="p-2 sm:p-2.5 font-mono font-bold text-slate-900">{estamp.grnNumber}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <td className="p-2 sm:p-2.5 font-semibold text-slate-700 bg-slate-50 border-r border-slate-200">
                Description of Document
              </td>
              <td className="p-2 sm:p-2.5 text-slate-900 font-medium">{estamp.description}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <td className="p-2 sm:p-2.5 font-semibold text-slate-700 bg-slate-50 border-r border-slate-200">
                First Party
              </td>
              <td className="p-2 sm:p-2.5 font-semibold text-slate-900">{estamp.firstPartyName}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <td className="p-2 sm:p-2.5 font-semibold text-slate-700 bg-slate-50 border-r border-slate-200">
                Second Party
              </td>
              <td className="p-2 sm:p-2.5 font-semibold text-slate-900">{estamp.secondPartyName}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <td className="p-2 sm:p-2.5 font-semibold text-slate-700 bg-slate-50 border-r border-slate-200">
                Stamp Duty Paid By
              </td>
              <td className="p-2 sm:p-2.5 text-slate-900">{estamp.firstPartyName}</td>
            </tr>
            <tr className="bg-emerald-50/50">
              <td className="p-2 sm:p-2.5 font-bold text-emerald-950 bg-emerald-100/60 border-r border-slate-200">
                Stamp Duty Amount
              </td>
              <td className="p-2 sm:p-2.5 font-bold text-base text-emerald-900">
                <span>{formatINR(estamp.stampDuty)}</span>
                <span className="block text-xs font-normal text-slate-600 mt-0.5">
                  ({estamp.stampDutyWords})
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer / QR / Barcode Verification rail */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-slate-300 font-sans text-xs">
        {/* Mock Barcode */}
        <div className="flex flex-col items-center sm:items-start">
          <div className="h-9 w-44 bg-slate-900 flex items-center justify-center p-1 rounded-sm">
            <div className="flex gap-[2px] w-full h-full bg-white px-1 items-center justify-between overflow-hidden">
              {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 2, 3, 1, 4, 2, 1, 3, 2, 4].map((w, i) => (
                <div
                  key={i}
                  className="bg-black h-full"
                  style={{ width: `${w * 1.5}px` }}
                />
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
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-emerald-600 bg-white hover:bg-emerald-50 text-emerald-900 transition-colors shadow-sm cursor-pointer"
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

      <div className="mt-4 pt-2 border-t border-dashed border-slate-300 text-center font-sans text-[10px] text-slate-500">
        Please write or type below this line the text of the agreement or attach annexure sheets.
      </div>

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
