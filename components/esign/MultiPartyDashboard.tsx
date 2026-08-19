'use client';

import React from 'react';
import { LegalDocument, Party, SignDetails } from '@/types';
import { maskAadhaar, formatDate } from '@/lib/utils';
import { CheckCircle2, Clock, ShieldCheck, PenTool, Lock, UserCheck, Sparkles, ArrowRight } from 'lucide-react';

interface Props {
  document: LegalDocument;
  onInitiateSign: (party: Party) => void;
  onAutoSignBoth?: () => void;
}

export function MultiPartyDashboard({ document, onInitiateSign, onAutoSignBoth }: Props) {
  const { firstParty, secondParty } = document;
  const isParty1Signed = firstParty.isSigned;
  const isParty2Signed = secondParty.isSigned;

  const totalSigned = (isParty1Signed ? 1 : 0) + (isParty2Signed ? 1 : 0);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
              Multi-Party Aadhaar eSign Matrix
            </h3>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${
                totalSigned === 2
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                  : totalSigned === 1
                  ? 'bg-amber-950 text-amber-300 border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {totalSigned === 2
                ? 'COMPLETED (2/2 Signed)'
                : totalSigned === 1
                ? 'PARTIALLY SIGNED (1/2)'
                : 'AWAITING SIGNATURES (0/2)'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Legally valid under Information Technology Act, 2000 (Section 3A & Second Schedule)
          </p>
        </div>

        {totalSigned < 2 && onAutoSignBoth && (
          <button
            type="button"
            onClick={onAutoSignBoth}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-semibold shadow-md transition-all cursor-pointer self-start sm:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Fast-Simulate Both Parties
          </button>
        )}
      </div>

      {/* Signing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {/* Party 1 Card */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            isParty1Signed
              ? 'bg-emerald-950/30 border-emerald-500/50 ring-1 ring-emerald-500/30'
              : 'bg-slate-950 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div
                className={`p-2 rounded-lg ${
                  isParty1Signed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {isParty1Signed ? <UserCheck className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                  First Party • {firstParty.label}
                </span>
                <h4 className="font-bold text-sm text-slate-200">{firstParty.name}</h4>
              </div>
            </div>

            <span
              className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase ${
                isParty1Signed
                  ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/40'
                  : 'bg-amber-900/40 text-amber-300 border border-amber-600/40'
              }`}
            >
              {isParty1Signed ? 'Signed' : 'Pending'}
            </span>
          </div>

          <div className="mt-3 text-xs space-y-1 text-slate-400">
            <div className="flex justify-between">
              <span>Aadhaar:</span>
              <span className="font-mono text-slate-300">{maskAadhaar(firstParty.aadhaar)}</span>
            </div>
            <div className="flex justify-between">
              <span>Mobile:</span>
              <span className="text-slate-300">{firstParty.phone}</span>
            </div>

            {isParty1Signed && firstParty.signDetails && (
              <div className="mt-2 pt-2 border-t border-emerald-800/40 text-[11px] font-mono text-emerald-300 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-sans">Cert Serial:</span>
                  <span>{firstParty.signDetails.certSerial}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-sans">Timestamp:</span>
                  <span>{formatDate(firstParty.signedAt || '')}</span>
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  Hash: {firstParty.signDetails.hash.slice(0, 24)}...
                </div>
              </div>
            )}
          </div>

          {!isParty1Signed ? (
            <button
              type="button"
              onClick={() => onInitiateSign(firstParty)}
              className="mt-4 w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <PenTool className="w-3.5 h-3.5" />
              Sign via Aadhaar eSign (Party 1)
            </button>
          ) : (
            <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              Digitally Sealed by C-DAC CA
            </div>
          )}
        </div>

        {/* Party 2 Card */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            isParty2Signed
              ? 'bg-emerald-950/30 border-emerald-500/50 ring-1 ring-emerald-500/30'
              : 'bg-slate-950 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div
                className={`p-2 rounded-lg ${
                  isParty2Signed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {isParty2Signed ? <UserCheck className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                  Second Party • {secondParty.label}
                </span>
                <h4 className="font-bold text-sm text-slate-200">{secondParty.name}</h4>
              </div>
            </div>

            <span
              className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase ${
                isParty2Signed
                  ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/40'
                  : 'bg-amber-900/40 text-amber-300 border border-amber-600/40'
              }`}
            >
              {isParty2Signed ? 'Signed' : 'Pending'}
            </span>
          </div>

          <div className="mt-3 text-xs space-y-1 text-slate-400">
            <div className="flex justify-between">
              <span>Aadhaar:</span>
              <span className="font-mono text-slate-300">{maskAadhaar(secondParty.aadhaar)}</span>
            </div>
            <div className="flex justify-between">
              <span>Mobile:</span>
              <span className="text-slate-300">{secondParty.phone}</span>
            </div>

            {isParty2Signed && secondParty.signDetails && (
              <div className="mt-2 pt-2 border-t border-emerald-800/40 text-[11px] font-mono text-emerald-300 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-sans">Cert Serial:</span>
                  <span>{secondParty.signDetails.certSerial}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-sans">Timestamp:</span>
                  <span>{formatDate(secondParty.signedAt || '')}</span>
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  Hash: {secondParty.signDetails.hash.slice(0, 24)}...
                </div>
              </div>
            )}
          </div>

          {!isParty2Signed ? (
            <button
              type="button"
              onClick={() => onInitiateSign(secondParty)}
              className="mt-4 w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <PenTool className="w-3.5 h-3.5" />
              Sign via Aadhaar eSign (Party 2)
            </button>
          ) : (
            <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              Digitally Sealed by C-DAC CA
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
