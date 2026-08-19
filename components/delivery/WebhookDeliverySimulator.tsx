'use client';

import React, { useState } from 'react';
import { LegalDocument, WebhookLog } from '@/types';
import { formatDate, maskAadhaar } from '@/lib/utils';
import { 
  Webhook, Send, CheckCheck, FileText, Download, Mail, 
  MessageSquare, Terminal, ExternalLink, ShieldCheck, Check, Sparkles, AlertCircle, Scale
} from 'lucide-react';

interface Props {
  document: LegalDocument;
  onDownloadPdf?: () => void;
}

export function WebhookDeliverySimulator({ document, onDownloadPdf }: Props) {
  const [activeTab, setActiveTab] = useState<'WHATSAPP' | 'EMAIL' | 'WEBHOOK_LOGS'>('WHATSAPP');

  const lastWebhook = document.webhookLogs && document.webhookLogs.length > 0
    ? document.webhookLogs[document.webhookLogs.length - 1]
    : null;

  const sampleFileName = `${document.title.replace(/\s+/g, '_')}_Executed.pdf`;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl font-sans text-slate-900">
      {/* Header with channel tabs */}
      <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl border border-emerald-200">
            <Send className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-base text-slate-900">
                Multi-Channel Delivery & Webhook Hub
              </h3>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-full font-mono font-bold">
                Auto-Dispatched
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Triggered via automated event <code className="text-emerald-700 font-semibold">document.esign.completed</code>
            </p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 bg-slate-200/70 p-1 rounded-2xl border border-slate-300/60">
          <button
            type="button"
            onClick={() => setActiveTab('WHATSAPP')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'WHATSAPP'
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-700" /> WhatsApp Cloud API
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('EMAIL')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'EMAIL'
                ? 'bg-white text-blue-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Mail className="w-3.5 h-3.5 text-blue-700" /> SendGrid Email
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('WEBHOOK_LOGS')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'WEBHOOK_LOGS'
                ? 'bg-white text-purple-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-purple-700" /> Webhook Payload
          </button>
        </div>
      </div>

      {/* Main Channel Preview Area */}
      <div className="p-6">
        {/* TAB 1: WHATSAPP CLOUD API SIMULATOR */}
        {activeTab === 'WHATSAPP' && (
          <div className="max-w-md mx-auto bg-[#EFEAE2] border border-slate-300 rounded-3xl overflow-hidden shadow-xl font-sans">
            {/* WhatsApp Top Bar */}
            <div className="bg-[#008069] px-4 py-3 text-white flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                  <Scale className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs leading-tight flex items-center gap-1">
                    LegalDocs Automated Desk
                  </h4>
                  <span className="text-[10px] text-emerald-100">Official WhatsApp Business Account</span>
                </div>
              </div>
              <span className="text-[10px] bg-black/20 px-2 py-0.5 rounded text-white font-mono">
                +91 98450 12345
              </span>
            </div>

            {/* Chat Body */}
            <div
              className="p-4 space-y-3 min-h-[340px] flex flex-col justify-end"
              style={{
                backgroundImage: 'radial-gradient(#00000010 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            >
              {/* Date Stamp */}
              <div className="text-center">
                <span className="text-[10px] bg-white/80 text-slate-600 px-3 py-1 rounded-full uppercase shadow-xs">
                  Today
                </span>
              </div>

              {/* Bot Message Bubble with PDF */}
              <div className="max-w-[90%] bg-white text-slate-900 p-3.5 rounded-2xl rounded-tl-xs shadow-md space-y-2.5 border border-slate-200">
                <p className="text-xs leading-relaxed text-slate-800">
                  👋 Hello <strong>{document.firstParty.name}</strong> & <strong>{document.secondParty.name}</strong>,
                  <br />
                  Your <strong>{document.title}</strong> has been successfully executed with e-Stamp certificate{' '}
                  <code className="text-emerald-800 bg-emerald-50 px-1 py-0.5 rounded font-bold">{document.estamp?.certNumber || 'IN-DL1098'}</code>{' '}
                  and dual Aadhaar eSignatures.
                </p>

                {/* PDF Attachment Tile */}
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between gap-2 shadow-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2 bg-red-100 text-red-700 rounded-lg">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-semibold text-xs truncate block text-slate-900">
                        {sampleFileName}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        3 Pages • 842 KB • PDF (Tamper-Proof)
                      </span>
                    </div>
                  </div>

                  {onDownloadPdf && (
                    <button
                      type="button"
                      onClick={onDownloadPdf}
                      title="Download Executed Agreement"
                      className="p-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-lg transition-colors cursor-pointer shrink-0"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                  <span className="italic">Valid under Indian IT Act 2000</span>
                  <span className="flex items-center gap-1 font-mono text-slate-500">
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SENDGRID EMAIL CLIENT SIMULATOR */}
        {activeTab === 'EMAIL' && (
          <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl font-sans">
            {/* Email Header */}
            <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-700" />
                <h4 className="font-bold text-sm text-slate-900">
                  Inbox Preview (SendGrid Cloud API Dispatch)
                </h4>
              </div>
              <span className="text-[10px] bg-blue-100 text-blue-800 border border-blue-300 px-2 py-0.5 rounded-full font-mono font-bold">
                Status: 250 OK Delivered
              </span>
            </div>

            {/* Email Subject & Meta */}
            <div className="p-4 border-b border-slate-200 text-xs space-y-1.5 bg-white">
              <div className="text-sm font-bold text-slate-900">
                [Executed Copy] {document.title} - {document.estamp?.certNumber || document.id}
              </div>
              <div className="flex justify-between text-slate-500">
                <span>
                  From: <strong className="text-slate-800">mudrank.in Automated Delivery &lt;no-reply@mudrank.in&gt;</strong>
                </span>
                <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="text-slate-500">
                To: <span className="text-slate-800">{document.firstParty.email}, {document.secondParty.email}</span>
              </div>
            </div>

            {/* Email HTML Body */}
            <div className="p-6 bg-slate-50/50 text-slate-800 text-xs space-y-4 leading-relaxed">
              <p>Dear {document.firstParty.name} & {document.secondParty.name},</p>
              <p>
                Congratulations! All required parties have successfully executed your document via{' '}
                <strong>UIDAI Aadhaar OTP eSign</strong>. The state e-Stamp certificate and cryptographic audit trail have been permanently attached.
              </p>

              {/* Summary card inside email */}
              <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-1.5 text-xs shadow-xs">
                <div className="font-bold text-slate-900 mb-1">Execution Summary:</div>
                <div className="flex justify-between text-slate-600">
                  <span>Document Title:</span>
                  <span className="text-slate-900 font-medium">{document.title}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>e-Stamp Certificate:</span>
                  <span className="text-emerald-800 font-mono font-bold">{document.estamp?.certNumber || 'IN-DL109832749812A'}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Duty Paid:</span>
                  <span className="text-slate-900 font-medium">₹{document.stampDutyAmount}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Signers Verified:</span>
                  <span className="text-slate-900 font-medium">2 / 2 Parties</span>
                </div>
              </div>

              {/* Attachment Pill */}
              <div className="p-3 bg-white rounded-2xl border border-slate-200 flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-red-100 text-red-700 rounded-lg">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-xs text-slate-900 block">{sampleFileName}</span>
                    <span className="text-[10px] text-slate-500">842 KB • Attached Sealed Copy</span>
                  </div>
                </div>
                {onDownloadPdf && (
                  <button
                    type="button"
                    onClick={onDownloadPdf}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-700 hover:bg-blue-600 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LIVE WEBHOOK PAYLOAD TERMINAL */}
        {activeTab === 'WEBHOOK_LOGS' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden font-mono text-xs shadow-xl">
            <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-slate-200">POST /api/webhooks/esign-completed</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded font-bold">
                  HTTP 200 OK
                </span>
                <span className="text-[10px] text-slate-400">Latency: 142ms</span>
              </div>
            </div>

            <div className="p-4 overflow-x-auto max-h-[380px] bg-slate-950 text-emerald-400 leading-relaxed text-[11px]">
              <pre className="font-mono">
{JSON.stringify(
  lastWebhook?.payload || {
    event: 'document.esign.completed',
    documentId: document.id,
    title: document.title,
    state: document.state,
    estamp: {
      certNumber: document.estamp?.certNumber || 'IN-DL109832749812A',
      grnNumber: document.estamp?.grnNumber || 'GRN-8923419082',
      stampDuty: document.stampDutyAmount || 100,
    },
    signers: [
      {
        role: 'FIRST_PARTY',
        name: document.firstParty.name,
        aadhaarMasked: maskAadhaar(document.firstParty.aadhaar),
        certSerial: document.firstParty.signDetails?.certSerial || 'ESP-IN-CCA-9081234',
        signedAt: document.firstParty.signedAt || new Date().toISOString(),
      },
      {
        role: 'SECOND_PARTY',
        name: document.secondParty.name,
        aadhaarMasked: maskAadhaar(document.secondParty.aadhaar),
        certSerial: document.secondParty.signDetails?.certSerial || 'ESP-IN-CCA-9081235',
        signedAt: document.secondParty.signedAt || new Date().toISOString(),
      },
    ],
    dispatch: {
      whatsappCloudApi: {
        status: 'delivered',
        messageId: 'wamid.HBgLOTE5ODQ1MDEyMzQ1FQIAEhgg...',
        recipients: [document.firstParty.phone, document.secondParty.phone],
      },
      sendgridEmailApi: {
        status: 'delivered',
        messageId: 'msg_984321908123@sg.legaldocs.in',
        recipients: [document.firstParty.email, document.secondParty.email],
      },
    },
    tamperProofSha256: document.sealedDocumentHash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  },
  null,
  2
)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
