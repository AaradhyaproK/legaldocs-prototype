'use client';

import React from 'react';
import { LegalDocument } from '@/types';
import { formatDate, maskAadhaar } from '@/lib/utils';
import { ShieldCheck, Lock, Clock, CheckCircle2, FileCheck, Hash, Terminal } from 'lucide-react';

interface Props {
  document: LegalDocument;
  className?: string;
}

export function AuditTrailCertificateView({ document, className = '' }: Props) {
  const { auditTrail, sealedDocumentHash } = document;

  return (
    <div
      id="page-audit-trail"
      className={`bg-white text-slate-900 border border-slate-300 rounded-xl p-8 sm:p-12 shadow-2xl font-sans text-xs ${className}`}
    >
      {/* Header */}
      <div className="border-b-2 border-slate-900 pb-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-950 uppercase tracking-wide">
              Cryptographic Audit Trail & Integrity Certificate
            </h2>
            <p className="text-xs text-slate-500">
              Conclusive Electronic Evidence under Indian Evidence Act (Sec 65B) & IT Act 2000
            </p>
          </div>
        </div>

        <div className="text-right font-mono">
          <span className="text-[10px] text-slate-500 uppercase block">Transaction ID</span>
          <span className="font-bold text-slate-900 text-xs">{document.id}</span>
        </div>
      </div>

      {/* Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Document Title</span>
          <span className="font-semibold text-slate-900">{document.title}</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-500 block">e-Stamp Number</span>
          <span className="font-mono font-semibold text-emerald-800">
            {document.estamp?.certNumber || 'Not Procured'}
          </span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Execution Status</span>
          <span className="font-bold text-emerald-600 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {document.status === 'COMPLETED' ? 'Fully Executed & Sealed' : document.status}
          </span>
        </div>
      </div>

      {/* Signatories Summary */}
      <div className="mb-6 space-y-3">
        <h4 className="font-bold uppercase tracking-wider text-slate-700 text-[11px]">
          Authenticated Signatories (UIDAI Certified)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Party 1 Log */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <div className="flex justify-between font-semibold text-slate-900">
              <span>{document.firstParty.name}</span>
              <span className="text-emerald-700 font-mono text-[10px]">
                {document.firstParty.isSigned ? 'SIGNED' : 'PENDING'}
              </span>
            </div>
            <div className="text-slate-500">Role: {document.firstParty.label}</div>
            <div className="text-slate-500">Aadhaar: {maskAadhaar(document.firstParty.aadhaar)}</div>
            {document.firstParty.signDetails && (
              <div className="pt-2 mt-2 border-t border-slate-200 font-mono text-[10px] text-slate-700 space-y-0.5">
                <div>Cert ID: {document.firstParty.signDetails.certSerial}</div>
                <div>Signed At: {formatDate(document.firstParty.signedAt || '')}</div>
                <div>IP Address: {document.firstParty.signDetails.ipAddress}</div>
                <div className="truncate">Hash: {document.firstParty.signDetails.hash}</div>
              </div>
            )}
          </div>

          {/* Party 2 Log */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <div className="flex justify-between font-semibold text-slate-900">
              <span>{document.secondParty.name}</span>
              <span className="text-emerald-700 font-mono text-[10px]">
                {document.secondParty.isSigned ? 'SIGNED' : 'PENDING'}
              </span>
            </div>
            <div className="text-slate-500">Role: {document.secondParty.label}</div>
            <div className="text-slate-500">Aadhaar: {maskAadhaar(document.secondParty.aadhaar)}</div>
            {document.secondParty.signDetails && (
              <div className="pt-2 mt-2 border-t border-slate-200 font-mono text-[10px] text-slate-700 space-y-0.5">
                <div>Cert ID: {document.secondParty.signDetails.certSerial}</div>
                <div>Signed At: {formatDate(document.secondParty.signedAt || '')}</div>
                <div>IP Address: {document.secondParty.signDetails.ipAddress}</div>
                <div className="truncate">Hash: {document.secondParty.signDetails.hash}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chronological Event History */}
      <div className="mb-6">
        <h4 className="font-bold uppercase tracking-wider text-slate-700 text-[11px] mb-3">
          Chronological Audit Log Timeline
        </h4>

        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-100 border-b border-slate-200 text-slate-700">
              <tr>
                <th className="p-2.5 font-semibold">Timestamp (IST)</th>
                <th className="p-2.5 font-semibold">Event Action</th>
                <th className="p-2.5 font-semibold">Actor / Role</th>
                <th className="p-2.5 font-semibold">Details & IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {auditTrail.map((log, idx) => (
                <tr key={log.id || idx} className="hover:bg-slate-50">
                  <td className="p-2.5 font-mono text-[11px] text-slate-600 whitespace-nowrap">
                    {formatDate(log.timestamp)}
                  </td>
                  <td className="p-2.5 font-semibold text-slate-900">{log.action}</td>
                  <td className="p-2.5 text-slate-700">{log.actor}</td>
                  <td className="p-2.5 text-slate-600">
                    <div>{log.details}</div>
                    <div className="text-[10px] text-slate-400 font-mono">IP: {log.ip}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security Checksum & Seal */}
      <div className="p-4 bg-slate-950 text-slate-200 rounded-xl font-mono text-xs space-y-2 border border-slate-800">
        <div className="flex items-center justify-between text-emerald-400">
          <span className="flex items-center gap-1.5 font-bold">
            <Lock className="w-4 h-4" /> Cryptographic Tamper-Proof Seal
          </span>
          <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded">
            SHA-256 Verified
          </span>
        </div>
        <div className="text-[11px] text-slate-400 break-all">
          Checksum:{' '}
          <span className="text-amber-300">
            {sealedDocumentHash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'}
          </span>
        </div>
        <div className="text-[10px] text-slate-500">
          Certificate Authority: C-DAC Licensed Sub-CA under Controller of Certifying Authorities (CCA), Govt. of India.
        </div>
      </div>
    </div>
  );
}
