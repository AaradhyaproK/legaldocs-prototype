'use client';

import React, { useState } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { DocumentType } from '@/types';
import { INDIAN_STATES } from '@/lib/sampleData';
import { formatINR, formatAadhaarInput, maskAadhaar } from '@/lib/utils';
import { 
  FileText, Users, Landmark, PenTool, Send, 
  Building, Building2, ShieldCheck, CheckCircle2, 
  ArrowRight, ArrowLeft, Plus, Trash2, Sparkles, 
  Lock, Check, Clock, UserCheck, Stamp, ChevronRight,
  UserPlus, Edit3, FileCode, UploadCloud, Eye, FileUp,
  Shield, CheckCheck, Scale, BadgeCheck, FileCheck
} from 'lucide-react';

interface LeftRailWizardProps {
  isFullWidthDrafting?: boolean;
}

export function LeftRailWizard({ isFullWidthDrafting = false }: LeftRailWizardProps) {
  const { 
    document, 
    activeStep, 
    setActiveStep, 
    loadPreset, 
    updateDocument, 
    addParty,
    removeParty,
    updateParty, 
    updateTerms,
    setIsStampingModalOpen,
    setSigningParty,
    procureStamp,
    fastSignBoth,
    setActiveA4Page,
    setIsCelebrationModalOpen
  } = useDocument();

  const [customClauseText, setCustomClauseText] = useState('');
  const [sameAsUserParty1, setSameAsUserParty1] = useState(false);

  const steps = [
    { id: 1, title: '1. Select Template', icon: FileText, desc: 'Choose Framework' },
    { id: 2, title: '2. Signatories KYC', icon: Users, desc: 'Authenticated Signers' },
    { id: 3, title: '3. Terms & Covenants', icon: Landmark, desc: 'Clauses & Duty' },
    { id: 4, title: '4. e-Stamp & eSign', icon: PenTool, desc: 'Execution Hub' },
    { id: 5, title: '5. Certified Dispatch', icon: Send, desc: 'Multi-Channel Delivery' },
  ];

  const handleToggleSameAsUser = (checked: boolean) => {
    setSameAsUserParty1(checked);
    if (checked && document.parties[0]) {
      updateParty(document.parties[0].id, {
        name: 'Dr. Ramesh Chandra Sharma',
        phone: '+91 98450 12345',
        email: 'ramesh.sharma@example.com',
        aadhaar: '548912345678',
        pan: 'ABCPS1234F',
        address: 'Flat 402, Oakwood Heights, Bandra West, Mumbai - 400050',
      });
    }
  };

  const handleAddCustomClause = () => {
    if (!customClauseText.trim()) return;
    const existing = document.terms.customClauses || [];
    updateTerms({
      customClauses: [...existing, customClauseText.trim()],
    });
    setCustomClauseText('');
  };

  const handleRemoveClause = (idx: number) => {
    const existing = document.terms.customClauses || [];
    updateTerms({
      customClauses: existing.filter((_, i) => i !== idx),
    });
  };

  return (
    <div className={`text-slate-900 overflow-hidden flex flex-col h-full font-sans ${isFullWidthDrafting ? 'bg-white' : 'bg-white border border-slate-200 rounded-xl shadow-xs'}`}>
      {/* Stepper Top Header */}
      <div className={`px-4 sm:px-10 py-3 border-b border-slate-200 shrink-0 ${isFullWidthDrafting ? 'bg-white' : 'bg-slate-50/90'}`}>
        <div className="flex items-center justify-between gap-2 overflow-x-auto max-w-[1400px] mx-auto">
          {steps.map((s) => {
            const Icon = s.icon;
            const isActive = activeStep === s.id;
            const isDone = activeStep > s.id;

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveStep(s.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-emerald-800 text-white shadow-xs font-bold ring-2 ring-emerald-600/30'
                    : isDone
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100/70'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <div className="text-left">
                  <div>{s.title}</div>
                </div>
                {isDone && <Check className="w-3.5 h-3.5 text-emerald-600 ml-0.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Step Scrollable Area */}
      <div className={`flex-1 overflow-y-auto ${isFullWidthDrafting ? 'px-4 sm:px-10 py-6 bg-white' : 'p-4 sm:p-8 space-y-6'}`}>
        
        {/* STEP 1: Full-Screen Executive Template Grid */}
        {activeStep === 1 && (
          <div className="space-y-6 max-w-[1300px] mx-auto">
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Choose Legal Document Framework
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Select a pre-compiled statutory framework or draft a bespoke agreement with custom covenants.
                </p>
              </div>

              <span className="text-[11px] font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full self-start sm:self-center">
                100% IT Act 2000 & Evidence Act Compliant
              </span>
            </div>

            {/* Large 4-Card Template Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              
              {/* 1. Residential Rental */}
              <div
                onClick={() => loadPreset('RENTAL_AGREEMENT')}
                className={`p-6 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between group ${
                  document.type === 'RENTAL_AGREEMENT'
                    ? 'bg-emerald-50/70 border-emerald-600 ring-4 ring-emerald-500/10 shadow-lg'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl border border-emerald-200 group-hover:scale-105 transition-transform">
                      <Building className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                        ⚡ Most Popular
                      </span>
                      {document.type === 'RENTAL_AGREEMENT' && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                      )}
                    </div>
                  </div>

                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
                    Residential Rental Agreement
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Standard 11-month residential lease deed covering monthly rent, refundable security deposit, lock-in period, society maintenance, and notice period stipulations.
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>Duty: ₹100 - ₹500 by State</span>
                  <span className="font-bold text-emerald-800">2-5 Signatories Supported →</span>
                </div>
              </div>

              {/* 2. Commercial Lease */}
              <div
                onClick={() => loadPreset('COMMERCIAL_LEASE')}
                className={`p-6 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between group ${
                  document.type === 'COMMERCIAL_LEASE'
                    ? 'bg-emerald-50/70 border-emerald-600 ring-4 ring-emerald-500/10 shadow-lg'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-teal-100 text-teal-800 rounded-2xl border border-teal-200 group-hover:scale-105 transition-transform">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-300">
                        🏢 Corporate Grade
                      </span>
                      {document.type === 'COMMERCIAL_LEASE' && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                      )}
                    </div>
                  </div>

                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
                    Commercial Office Space Lease
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Enterprise corporate commercial deed with annual compounding escalation (5%), fitout period, TDS withholding (Sec 194-I), dedicated parking bays, and power backup terms.
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>Corporate LLP / Pvt Ltd</span>
                  <span className="font-bold text-teal-800">Commercial Term Sheet →</span>
                </div>
              </div>

              {/* 3. Founder NDA */}
              <div
                onClick={() => loadPreset('NDA')}
                className={`p-6 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between group ${
                  document.type === 'NDA'
                    ? 'bg-emerald-50/70 border-emerald-600 ring-4 ring-emerald-500/10 shadow-lg'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-blue-100 text-blue-800 rounded-2xl border border-blue-200 group-hover:scale-105 transition-transform">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-300">
                        🔒 Bilateral IP Protection
                      </span>
                      {document.type === 'NDA' && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                      )}
                    </div>
                  </div>

                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
                    Founder & Investor Mutual NDA
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Bilateral Non-Disclosure Agreement safeguarding proprietary algorithms, ML weights, financial cap tables, customer data, and employee non-solicitation covenants.
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>3 to 5 Years Survival</span>
                  <span className="font-bold text-blue-800">Seed & Series A Due Diligence →</span>
                </div>
              </div>

              {/* 4. Custom Drafter */}
              <div
                onClick={() => loadPreset('CUSTOM_DOCUMENT')}
                className={`p-6 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between group ${
                  document.type === 'CUSTOM_DOCUMENT'
                    ? 'bg-amber-50/70 border-amber-600 ring-4 ring-amber-500/10 shadow-lg'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-amber-100 text-amber-800 rounded-2xl border border-amber-200 group-hover:scale-105 transition-transform">
                      <Edit3 className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                        ✍️ Bespoke Drafter
                      </span>
                      {document.type === 'CUSTOM_DOCUMENT' && (
                        <CheckCircle2 className="w-5 h-5 text-amber-700" />
                      )}
                    </div>
                  </div>

                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
                    Custom / Blank Drafter & Upload
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Write your own customized legal deed, paste lawyer-provided contracts, or upload Front & Back Sides to affix State e-Stamps and UIDAI Aadhaar eSignatures.
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>Raw Text or Multi-Side Upload</span>
                  <span className="font-bold text-amber-800">Custom Covenants →</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Signatories KYC */}
        {activeStep === 2 && (
          <div className="space-y-6 max-w-[1300px] mx-auto">
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Signatories & Authenticated Parties
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Enter identity records for all signatories. Mobile numbers will receive secure UIDAI OTPs for Aadhaar eSign.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => addParty('Signatory')}
                  className="flex items-center gap-1.5 px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Add Signatory</span>
                </button>
              </div>
            </div>

            {/* Quick 1-Click Autofill Banner */}
            <div className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <BadgeCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                <div>
                  <span className="text-emerald-950 font-bold block">Quick Fill Party 1 with Verified KYC</span>
                  <span className="text-emerald-800 text-[11px]">Auto-fills Dr. Ramesh Chandra Sharma's Aadhaar & Address records.</span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={sameAsUserParty1}
                onChange={(e) => handleToggleSameAsUser(e.target.checked)}
                className="w-5 h-5 rounded text-emerald-700 accent-emerald-700 cursor-pointer"
              />
            </div>

            {/* Signatories Cards List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {document.parties.map((party, index) => (
                <div
                  key={party.id || index}
                  className="p-5 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-4 relative shadow-xs hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-emerald-800 text-white font-bold text-xs flex items-center justify-center font-mono">
                        {index + 1}
                      </span>
                      <input
                        type="text"
                        value={party.label}
                        onChange={(e) => updateParty(party.id, { label: e.target.value })}
                        className="font-bold text-sm text-slate-900 bg-transparent border-b border-dashed border-slate-400 focus:outline-none focus:border-emerald-600 px-1"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400 font-mono">
                        {party.isSigned ? 'Signed ✅' : 'Pending eSign'}
                      </span>
                      {document.parties.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeParty(party.id)}
                          title="Remove Signatory"
                          className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      value={party.name}
                      onChange={(e) => updateParty(party.id, { name: e.target.value })}
                      placeholder="e.g. Full Legal Name"
                      className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile (SMS OTP)</label>
                      <input
                        type="text"
                        value={party.phone}
                        onChange={(e) => updateParty(party.id, { phone: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">12-Digit Aadhaar / VID</label>
                      <input
                        type="text"
                        maxLength={14}
                        value={formatAadhaarInput(party.aadhaar)}
                        onChange={(e) => updateParty(party.id, { aadhaar: e.target.value.replace(/\D/g, '') })}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Email (PDF Delivery)</label>
                      <input
                        type="email"
                        value={party.email}
                        onChange={(e) => updateParty(party.id, { email: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">PAN Card (Optional)</label>
                      <input
                        type="text"
                        value={party.pan || ''}
                        onChange={(e) => updateParty(party.id, { pan: e.target.value.toUpperCase() })}
                        placeholder="e.g. ABCPS1234F"
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs font-mono uppercase text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Residential / Registered Address</label>
                    <textarea
                      rows={2}
                      value={party.address}
                      onChange={(e) => updateParty(party.id, { address: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Terms, Data & Universal PDF Upload */}
        {activeStep === 3 && (
          <div className="space-y-6 max-w-[1300px] mx-auto">
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  {document.title} Stipulations
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Configure commercial terms, state e-stamp duty, or upload your lawyer-drafted PDF.
                </p>
              </div>

              {/* Mode Switcher */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs self-start sm:self-center">
                <button
                  type="button"
                  onClick={() => updateTerms({ inputMode: 'STRUCTURED_FORM' })}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                    document.terms.inputMode !== 'UPLOAD_RAW_PDF'
                      ? 'bg-white text-emerald-900 shadow-xs ring-1 ring-slate-200'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Guided Form</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateTerms({ inputMode: 'UPLOAD_RAW_PDF' })}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                    document.terms.inputMode === 'UPLOAD_RAW_PDF'
                      ? 'bg-white text-emerald-900 shadow-xs ring-1 ring-slate-200'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <FileUp className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Upload Raw PDF</span>
                </button>
              </div>
            </div>

            {/* State Jurisdiction & Stamp Duty (Always required for State Treasury) */}
            <div className="p-5 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-8">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Executing State Jurisdiction (State Treasury e-Stamp Paper)
                  </label>
                  <select
                    value={document.state}
                    onChange={(e) => {
                      const st = INDIAN_STATES.find((s) => s.name === e.target.value);
                      updateDocument({
                        state: e.target.value,
                        stampDutyAmount: st ? st.stampDuty : 100,
                      });
                    }}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s.code} value={s.name}>
                        {s.name} (Mandatory Base Duty: ₹{s.stampDuty})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-4 bg-white p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
                  <span className="text-xs text-slate-600 font-medium">State Base Duty:</span>
                  <span className="font-extrabold text-base text-emerald-900 font-mono">
                    {formatINR(document.stampDutyAmount)}
                  </span>
                </div>
              </div>
            </div>

            {/* RAW PDF UPLOAD BRANCH */}
            {document.terms.inputMode === 'UPLOAD_RAW_PDF' ? (
              <div className="p-6 bg-white rounded-2xl border-2 border-dashed border-emerald-300 space-y-5 shadow-xs">
                <div className="text-center space-y-1.5">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                    <FileUp className="w-7 h-7" />
                  </div>
                  <h3 className="font-extrabold text-base text-slate-900">Upload Your Lawyer-Drafted PDF / Word Document</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Upload any custom agreement or contract. Mudrank will attach the official State e-Stamp Certificate as Page 1 and execute Aadhaar DSC eSignatures.
                  </p>
                </div>

                {document.terms.uploadedPdfFile ? (
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-300 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-emerald-200 text-emerald-950 rounded-xl">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-emerald-950">
                          {document.terms.uploadedPdfFile.fileName}
                        </div>
                        <div className="text-xs text-emerald-800 font-mono">
                          {document.terms.uploadedPdfFile.fileSizeFormatted} • Uploaded & Ready to Stamp
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => updateTerms({ uploadedPdfFile: undefined })}
                      className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-300 rounded-2xl hover:bg-emerald-50/40 cursor-pointer transition-colors">
                    <UploadCloud className="w-10 h-10 text-emerald-700 mb-2" />
                    <span className="text-sm font-bold text-slate-800">Click to Select PDF / Word File</span>
                    <span className="text-xs text-slate-400 mt-1">Supports .PDF, .DOCX, Scanned PNG/JPG (Up to 25MB)</span>
                    <input
                      type="file"
                      accept="application/pdf,image/*,application/msword"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            updateTerms({
                              uploadedPdfFile: {
                                fileName: file.name,
                                fileSizeFormatted: `${(file.size / 1024).toFixed(1)} KB`,
                                fileDataUrl: event.target?.result as string,
                                uploadedAt: new Date().toISOString(),
                              },
                            });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-slate-200 text-xs">
                  <span className="text-slate-500">Need a test document?</span>
                  <button
                    type="button"
                    onClick={() => {
                      updateTerms({
                        uploadedPdfFile: {
                          fileName: `${document.title.replace(/\s+/g, '_')}_Final_Draft.pdf`,
                          fileSizeFormatted: '480 KB',
                          fileDataUrl: '/logo-mudranka.svg',
                          uploadedAt: new Date().toISOString(),
                        },
                      });
                    }}
                    className="text-emerald-800 hover:text-emerald-900 font-bold underline cursor-pointer"
                  >
                    Attach Sample Executable PDF
                  </button>
                </div>
              </div>
            ) : (
              /* STRUCTURED INPUTS BRANCH */
              <div className="space-y-6">
                {/* 1. RESIDENTIAL RENTAL SPECIFIC FIELDS */}
                {document.type === 'RENTAL_AGREEMENT' && (
                  <div className="p-6 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Monthly Rent (₹)
                        </label>
                        <input
                          type="number"
                          value={document.terms.rentAmount || 0}
                          onChange={(e) => updateTerms({ rentAmount: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold focus:ring-2 focus:ring-emerald-500/40"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Interest-Free Security Deposit (₹)
                        </label>
                        <input
                          type="number"
                          value={document.terms.securityDeposit || 0}
                          onChange={(e) => updateTerms({ securityDeposit: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold focus:ring-2 focus:ring-emerald-500/40"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Tenure (Months)
                        </label>
                        <input
                          type="number"
                          value={document.terms.durationMonths || 11}
                          onChange={(e) => updateTerms({ durationMonths: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono focus:ring-2 focus:ring-emerald-500/40"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Lock-In (Months)
                        </label>
                        <input
                          type="number"
                          value={document.terms.lockInMonths || 6}
                          onChange={(e) => updateTerms({ lockInMonths: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono focus:ring-2 focus:ring-emerald-500/40"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Notice Period (Days)
                        </label>
                        <input
                          type="number"
                          value={document.terms.noticePeriodDays || 30}
                          onChange={(e) => updateTerms({ noticePeriodDays: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono focus:ring-2 focus:ring-emerald-500/40"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Residential Premises Address & Unit Description
                      </label>
                      <input
                        type="text"
                        value={document.terms.propertyAddress || ''}
                        onChange={(e) => updateTerms({ propertyAddress: e.target.value })}
                        placeholder="e.g. Flat 402, Oakwood Heights, Linking Road, Bandra West, Mumbai - 400050"
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500/40"
                      />
                    </div>
                  </div>
                )}

                {/* 2. COMMERCIAL LEASE SPECIFIC FIELDS */}
                {document.type === 'COMMERCIAL_LEASE' && (
                  <div className="p-6 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Monthly Lease Rent (₹)
                        </label>
                        <input
                          type="number"
                          value={document.terms.rentAmount || 0}
                          onChange={(e) => updateTerms({ rentAmount: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Commercial Security Deposit (₹)
                        </label>
                        <input
                          type="number"
                          value={document.terms.securityDeposit || 0}
                          onChange={(e) => updateTerms({ securityDeposit: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Annual Escalation (%)
                        </label>
                        <input
                          type="number"
                          value={document.terms.escalationPercent || 5}
                          onChange={(e) => updateTerms({ escalationPercent: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Carpet Area (Sq.Ft)
                        </label>
                        <input
                          type="number"
                          value={document.terms.carpetAreaSqFt || 3200}
                          onChange={(e) => updateTerms({ carpetAreaSqFt: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Parking Bays
                        </label>
                        <input
                          type="number"
                          value={document.terms.parkingBays || 12}
                          onChange={(e) => updateTerms({ parkingBays: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Commercial Tech Park / Unit Address
                      </label>
                      <input
                        type="text"
                        value={document.terms.propertyAddress || ''}
                        onChange={(e) => updateTerms({ propertyAddress: e.target.value })}
                        placeholder="e.g. Unit 302, Prestige Tech Park IV, Outer Ring Road, Bengaluru - 560103"
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                      />
                    </div>
                  </div>
                )}

                {/* 3. FOUNDER NDA SPECIFIC FIELDS */}
                {document.type === 'NDA' && (
                  <div className="p-6 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Confidentiality Period (Years)
                        </label>
                        <input
                          type="number"
                          value={document.terms.confidentialityPeriodYears || 3}
                          onChange={(e) => updateTerms({ confidentialityPeriodYears: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Governing Jurisdiction Court
                        </label>
                        <input
                          type="text"
                          value={document.terms.governingLaw || 'Courts of Mumbai, India'}
                          onChange={(e) => updateTerms({ governingLaw: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Purpose of Evaluation & Protected Information Scope
                      </label>
                      <input
                        type="text"
                        value={document.terms.purpose || ''}
                        onChange={(e) => updateTerms({ purpose: e.target.value })}
                        placeholder="e.g. Strategic Series A Investment evaluation & Legal AI proprietary model licensing"
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                      />
                    </div>
                  </div>
                )}

                {/* 4. CUSTOM DRAFTER SPECIFIC FIELDS */}
                {document.type === 'CUSTOM_DOCUMENT' && (
                  <div className="p-6 bg-amber-50/70 rounded-2xl border border-amber-300 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Instrument Title</label>
                      <input
                        type="text"
                        value={document.terms.customTitle || document.title}
                        onChange={(e) => {
                          updateTerms({ customTitle: e.target.value });
                          updateDocument({ title: e.target.value });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Legal Body & Clauses</label>
                      <textarea
                        rows={7}
                        value={document.terms.customDocumentBody || ''}
                        onChange={(e) => updateTerms({ customDocumentBody: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl p-3.5 text-xs font-serif text-slate-900 leading-relaxed"
                      />
                    </div>
                  </div>
                )}

                {/* Custom Clauses Adder */}
                <div className="p-6 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-3">
                  <h3 className="text-xs font-bold text-slate-800">Special Covenants & Custom Stipulations</h3>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customClauseText}
                      onChange={(e) => setCustomClauseText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddCustomClause()}
                      placeholder="Type bespoke clause and press Add..."
                      className="flex-1 bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500/40"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomClause}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {document.terms.customClauses && document.terms.customClauses.length > 0 && (
                    <div className="space-y-2 pt-2">
                      {document.terms.customClauses.map((c, i) => (
                        <div
                          key={i}
                          className="p-3 bg-white rounded-xl border border-slate-200 flex items-start justify-between gap-3 text-xs text-slate-700"
                        >
                          <span className="font-mono text-slate-400 text-[11px] mt-0.5">{i + 1}.</span>
                          <p className="flex-1 text-xs leading-relaxed">{c}</p>
                          <button
                            type="button"
                            onClick={() => handleRemoveClause(i)}
                            className="text-slate-400 hover:text-red-600 p-1 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: e-Stamp & N-Party eSign Operations Hub */}
        {activeStep === 4 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">Execution Hub: e-Stamp & eSign</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Execute State e-Stamping on Page 1 and multi-party UIDAI signatures.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveStep(3)}
                className="text-xs font-bold text-emerald-800 hover:text-emerald-900 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 transition-colors cursor-pointer"
              >
                ← Edit Details
              </button>
            </div>

            {/* Stamping Tile */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 bg-amber-100 text-amber-800 rounded-xl">
                    <Stamp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-slate-900">State e-Stamp Certificate</h4>
                    <span className="text-[11px] text-slate-500">
                      {document.estamp ? `Issued: ${document.estamp.certNumber}` : 'Affixed on Page 1'}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${
                    document.estamp
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-amber-100 text-amber-800 border border-amber-300'
                  }`}
                >
                  {document.estamp ? 'Affixed ✅' : 'Pending'}
                </span>
              </div>

              {!document.estamp ? (
                <button
                  type="button"
                  onClick={() => setIsStampingModalOpen(true)}
                  className="w-full py-3 px-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Stamp className="w-4 h-4" />
                  Procure State e-Stamp ({formatINR(document.stampDutyAmount)})
                </button>
              ) : (
                <div className="text-xs font-mono text-emerald-800 bg-emerald-50/80 p-3 rounded-xl border border-emerald-200 space-y-1">
                  <div className="flex justify-between">
                    <span>Certificate No:</span>
                    <span className="font-bold">{document.estamp.certNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Govt Reference (GRN):</span>
                    <span>{document.estamp.grnNumber}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Dynamic Multi-Signatures Matrix */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-800">
                  Aadhaar eSign ({document.parties.filter(p => p.isSigned).length}/{document.parties.length} Signed)
                </h4>
                <button
                  type="button"
                  onClick={fastSignBoth}
                  className="text-xs text-emerald-800 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Fast-Sign All ({document.parties.length})
                </button>
              </div>

              {/* All Parties List */}
              <div className="space-y-2.5">
                {document.parties.map((party, idx) => (
                  <div
                    key={party.id || idx}
                    className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono font-bold bg-slate-200 px-1.5 py-0.2 rounded text-slate-700">
                          #{idx + 1}
                        </span>
                        <span className="text-xs font-bold text-slate-900 truncate max-w-[170px]">{party.name}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                        {maskAadhaar(party.aadhaar)} • {party.label}
                      </div>
                    </div>

                    {party.isSigned ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Signed
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSigningParty(party)}
                        className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0"
                      >
                        eSign #{idx + 1}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Delivery Hub */}
        {activeStep === 5 && (
          <div className="space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">Certified Distribution Logs</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Automated document distribution receipts and tamper-proof verification.
              </p>
            </div>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-950 space-y-2">
              <div className="flex items-center justify-between font-bold">
                <span>Webhook Status:</span>
                <span className="font-mono text-emerald-800">HTTP 200 OK (Executed)</span>
              </div>
              <div className="text-xs text-emerald-900 leading-relaxed">
                Dispatched to all {document.parties.length} authenticated parties via WhatsApp Cloud API and SendGrid Email.
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2 font-mono">
              <div className="font-bold text-slate-700 font-sans">Tamper-Proof Checksum Seal:</div>
              <div className="text-[11px] text-slate-600 break-all bg-white p-3 rounded-xl border border-slate-200">
                {document.sealedDocumentHash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Stepper Bottom Navigation Footer */}
      <div className={`px-4 sm:px-10 py-3.5 border-t border-slate-200 shrink-0 ${isFullWidthDrafting ? 'bg-white' : 'bg-slate-50/90'}`}>
        <div className="flex items-center justify-between max-w-[1400px] mx-auto w-full">
          <button
            type="button"
            disabled={activeStep === 1}
            onClick={() => setActiveStep(Math.max(1, activeStep - 1) as any)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Previous
          </button>

          {activeStep < 3 ? (
            <button
              type="button"
              onClick={() => setActiveStep((activeStep + 1) as any)}
              className="flex items-center gap-2 px-6 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : activeStep === 3 ? (
            <button
              type="button"
              onClick={() => setActiveStep(4)}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-extrabold shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <span>Generate Document & Proceed to eSign</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={async () => {
                if (!document.estamp) {
                  await procureStamp(document.state, document.stampDutyAmount);
                }
                const allSigned = document.parties.every((p) => p.isSigned);
                if (!allSigned) {
                  await fastSignBoth();
                }
                setIsCelebrationModalOpen(true);
              }}
              className="flex items-center gap-2 px-8 py-2.5 bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-extrabold shadow-md hover:shadow-lg transition-all cursor-pointer ring-2 ring-emerald-500/20"
            >
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>Submit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
