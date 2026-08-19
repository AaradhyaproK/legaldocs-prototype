'use client';

import React, { useState } from 'react';
import { LegalDocument, DocumentType } from '@/types';
import { INDIAN_STATES, DOCUMENT_PRESETS, createInitialDocument } from '@/lib/sampleData';
import { formatINR, formatAadhaarInput } from '@/lib/utils';
import { 
  FileText, Users, Landmark, Eye, CheckCircle2, 
  ArrowRight, ArrowLeft, Plus, Trash2, Sparkles, Building, ShieldCheck
} from 'lucide-react';
import { useToast } from '../ui/Toast';

interface Props {
  document: LegalDocument;
  onUpdateDocument: (doc: LegalDocument) => void;
  onProceedToStamping: () => void;
}

export function DocumentWizard({ document, onUpdateDocument, onProceedToStamping }: Props) {
  const { showToast } = useToast();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [customClauseInput, setCustomClauseInput] = useState('');

  const loadPreset = (type: DocumentType) => {
    const newDoc = createInitialDocument(type);
    onUpdateDocument(newDoc);
    showToast({
      title: 'Template Loaded! 📄',
      description: `Loaded pre-filled details for ${newDoc.title}.`,
      type: 'info',
    });
  };

  const handleAddClause = () => {
    if (!customClauseInput.trim()) return;
    const currentClauses = document.terms.customClauses || [];
    onUpdateDocument({
      ...document,
      terms: {
        ...document.terms,
        customClauses: [...currentClauses, customClauseInput.trim()],
      },
    });
    setCustomClauseInput('');
  };

  const handleRemoveClause = (index: number) => {
    const currentClauses = document.terms.customClauses || [];
    onUpdateDocument({
      ...document,
      terms: {
        ...document.terms,
        customClauses: currentClauses.filter((_, i) => i !== index),
      },
    });
  };

  const steps = [
    { id: 1, title: 'Document Type', icon: FileText },
    { id: 2, title: 'Parties Data', icon: Users },
    { id: 3, title: 'Terms & Stamping', icon: Landmark },
    { id: 4, title: 'Review & Draft', icon: Eye },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden font-sans">
      {/* Wizard Progress Header */}
      <div className="p-4 sm:p-6 bg-slate-950 border-b border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              Interactive Legal Drafter
            </span>
            <h2 className="text-xl font-bold text-slate-100 mt-0.5">{document.title}</h2>
          </div>

          {/* Quick preset buttons */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden lg:inline">Quick Preload:</span>
            <button
              type="button"
              onClick={() => loadPreset('RENTAL_AGREEMENT')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                document.type === 'RENTAL_AGREEMENT'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Rental Agreement
            </button>
            <button
              type="button"
              onClick={() => loadPreset('NDA')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                document.type === 'NDA'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Mutual NDA
            </button>
            <button
              type="button"
              onClick={() => loadPreset('AFFIDAVIT')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                document.type === 'AFFIDAVIT'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Affidavit
            </button>
          </div>
        </div>

        {/* Step Indicator Tabs */}
        <div className="grid grid-cols-4 gap-2 mt-6">
          {steps.map((s) => {
            const Icon = s.icon;
            const isActive = currentStep === s.id;
            const isCompleted = currentStep > s.id;

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentStep(s.id as any)}
                className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300 ring-1 ring-emerald-500/50'
                    : isCompleted
                    ? 'bg-slate-900 border-slate-700 text-slate-300'
                    : 'bg-slate-950/40 border-slate-800 text-slate-500 hover:text-slate-400'
                }`}
              >
                <div
                  className={`p-1.5 rounded-lg shrink-0 ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950'
                      : isCompleted
                      ? 'bg-emerald-900/60 text-emerald-300'
                      : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 hidden md:block">
                  <span className="text-[10px] uppercase font-bold tracking-wider block opacity-70">
                    Step {s.id}
                  </span>
                  <span className="text-xs font-semibold truncate block">{s.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="p-6">
        {/* STEP 1: Select Document Type */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-100">Choose Legal Document Architecture</h3>
              <p className="text-xs text-slate-400 mt-1">
                Select the legal template to dynamically compile clauses, jurisdiction terms, and stamp duty rates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Option 1: Rental */}
              <div
                onClick={() => loadPreset('RENTAL_AGREEMENT')}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                  document.type === 'RENTAL_AGREEMENT'
                    ? 'bg-emerald-950/40 border-emerald-500 ring-2 ring-emerald-500/20'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl">
                    <Building className="w-6 h-6" />
                  </div>
                  {document.type === 'RENTAL_AGREEMENT' && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  )}
                </div>
                <h4 className="font-bold text-slate-100 text-base">Residential Rental Agreement</h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  11-month lease agreement between Landlord and Tenant with rent, deposit, lock-in, and notice clauses.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-emerald-400 font-semibold flex items-center justify-between">
                  <span>Standard Stamp Duty:</span>
                  <span>₹100 - ₹500</span>
                </div>
              </div>

              {/* Option 2: NDA */}
              <div
                onClick={() => loadPreset('NDA')}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                  document.type === 'NDA'
                    ? 'bg-blue-950/40 border-blue-500 ring-2 ring-blue-500/20'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  {document.type === 'NDA' && (
                    <CheckCircle2 className="w-5 h-5 text-blue-400" />
                  )}
                </div>
                <h4 className="font-bold text-slate-100 text-base">Mutual Non-Disclosure (NDA)</h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  Bilateral IP protection, confidentiality obligations, non-solicitation, and Indian jurisdiction clauses.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-blue-400 font-semibold flex items-center justify-between">
                  <span>Standard Stamp Duty:</span>
                  <span>₹100</span>
                </div>
              </div>

              {/* Option 3: Affidavit */}
              <div
                onClick={() => loadPreset('AFFIDAVIT')}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                  document.type === 'AFFIDAVIT'
                    ? 'bg-purple-950/40 border-purple-500 ring-2 ring-purple-500/20'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl">
                    <Landmark className="w-6 h-6" />
                  </div>
                  {document.type === 'AFFIDAVIT' && (
                    <CheckCircle2 className="w-5 h-5 text-purple-400" />
                  )}
                </div>
                <h4 className="font-bold text-slate-100 text-base">General Sworn Affidavit</h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  Solemn verification & truth declaration under Indian Oaths Act for name change, address, or official proofs.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-purple-400 font-semibold flex items-center justify-between">
                  <span>Standard Stamp Duty:</span>
                  <span>₹100 - ₹500</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Parties Data */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-100">Signatory & Parties Identification</h3>
              <p className="text-xs text-slate-400 mt-1">
                Enter legal particulars for both parties. Aadhaar numbers will be verified during digital signing.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* First Party Form Card */}
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">
                      Party 1 (Executing Party)
                    </span>
                    <h4 className="font-bold text-sm text-slate-200">{document.firstParty.label}</h4>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    value={document.firstParty.name}
                    onChange={(e) =>
                      onUpdateDocument({
                        ...document,
                        firstParty: { ...document.firstParty, name: e.target.value },
                      })
                    }
                    placeholder="e.g. Dr. Ramesh Chandra Sharma"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone (SMS OTP)</label>
                    <input
                      type="text"
                      value={document.firstParty.phone}
                      onChange={(e) =>
                        onUpdateDocument({
                          ...document,
                          firstParty: { ...document.firstParty, phone: e.target.value },
                        })
                      }
                      placeholder="+91 98450 12345"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:ring-2 focus:ring-emerald-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">12-Digit Aadhaar</label>
                    <input
                      type="text"
                      maxLength={14}
                      value={formatAadhaarInput(document.firstParty.aadhaar)}
                      onChange={(e) =>
                        onUpdateDocument({
                          ...document,
                          firstParty: { ...document.firstParty, aadhaar: e.target.value.replace(/\D/g, '') },
                        })
                      }
                      placeholder="5489 1234 5678"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm font-mono text-slate-100 focus:ring-2 focus:ring-emerald-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email (For Delivery)</label>
                  <input
                    type="email"
                    value={document.firstParty.email}
                    onChange={(e) =>
                      onUpdateDocument({
                        ...document,
                        firstParty: { ...document.firstParty, email: e.target.value },
                      })
                    }
                    placeholder="ramesh@example.com"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Residential / Registered Address</label>
                  <textarea
                    rows={2}
                    value={document.firstParty.address}
                    onChange={(e) =>
                      onUpdateDocument({
                        ...document,
                        firstParty: { ...document.firstParty, address: e.target.value },
                      })
                    }
                    placeholder="Full address with Pin Code"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>
              </div>

              {/* Second Party Form Card */}
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-blue-400">
                      Party 2 (Counterparty)
                    </span>
                    <h4 className="font-bold text-sm text-slate-200">{document.secondParty.label}</h4>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    value={document.secondParty.name}
                    onChange={(e) =>
                      onUpdateDocument({
                        ...document,
                        secondParty: { ...document.secondParty, name: e.target.value },
                      })
                    }
                    placeholder="e.g. Priyanka Ananya Verma"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone (SMS OTP)</label>
                    <input
                      type="text"
                      value={document.secondParty.phone}
                      onChange={(e) =>
                        onUpdateDocument({
                          ...document,
                          secondParty: { ...document.secondParty, phone: e.target.value },
                        })
                      }
                      placeholder="+91 97110 98765"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:ring-2 focus:ring-blue-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">12-Digit Aadhaar</label>
                    <input
                      type="text"
                      maxLength={14}
                      value={formatAadhaarInput(document.secondParty.aadhaar)}
                      onChange={(e) =>
                        onUpdateDocument({
                          ...document,
                          secondParty: { ...document.secondParty, aadhaar: e.target.value.replace(/\D/g, '') },
                        })
                      }
                      placeholder="8912 3456 7890"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm font-mono text-slate-100 focus:ring-2 focus:ring-blue-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email (For Delivery)</label>
                  <input
                    type="email"
                    value={document.secondParty.email}
                    onChange={(e) =>
                      onUpdateDocument({
                        ...document,
                        secondParty: { ...document.secondParty, email: e.target.value },
                      })
                    }
                    placeholder="priyanka@example.com"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Residential / Registered Address</label>
                  <textarea
                    rows={2}
                    value={document.secondParty.address}
                    onChange={(e) =>
                      onUpdateDocument({
                        ...document,
                        secondParty: { ...document.secondParty, address: e.target.value },
                      })
                    }
                    placeholder="Full address with Pin Code"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Terms & Stamping */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-100">Commercial Terms & State Stamping</h3>
              <p className="text-xs text-slate-400 mt-1">
                Configure stamp duty jurisdiction and financial stipulations for automatic legal drafting.
              </p>
            </div>

            {/* Jurisdiction & Stamp Duty */}
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Executing State (Stamp Act Jurisdiction)
                </label>
                <select
                  value={document.state}
                  onChange={(e) => {
                    const st = INDIAN_STATES.find((s) => s.name === e.target.value);
                    onUpdateDocument({
                      ...document,
                      state: e.target.value,
                      stampDutyAmount: st ? st.stampDuty : 100,
                    });
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:ring-2 focus:ring-emerald-500/50"
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s.code} value={s.name}>
                      {s.name} (Base Duty: ₹{s.stampDuty})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Stamp Duty Amount
                </label>
                <div className="flex gap-3">
                  {[100, 500].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() =>
                        onUpdateDocument({
                          ...document,
                          stampDutyAmount: amt,
                        })
                      }
                      className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                        document.stampDutyAmount === amt
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-500'
                          : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-600'
                      }`}
                    >
                      {formatINR(amt)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Document Specific Fields */}
            {document.type === 'RENTAL_AGREEMENT' && (
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
                <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">
                  Tenancy Commercials
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Monthly Rent (₹)</label>
                    <input
                      type="number"
                      value={document.terms.rentAmount || ''}
                      onChange={(e) =>
                        onUpdateDocument({
                          ...document,
                          terms: { ...document.terms, rentAmount: Number(e.target.value) },
                        })
                      }
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Security Deposit (₹)</label>
                    <input
                      type="number"
                      value={document.terms.securityDeposit || ''}
                      onChange={(e) =>
                        onUpdateDocument({
                          ...document,
                          terms: { ...document.terms, securityDeposit: Number(e.target.value) },
                        })
                      }
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Duration (Months)</label>
                    <input
                      type="number"
                      value={document.terms.durationMonths || 11}
                      onChange={(e) =>
                        onUpdateDocument({
                          ...document,
                          terms: { ...document.terms, durationMonths: Number(e.target.value) },
                        })
                      }
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Property Description</label>
                  <input
                    type="text"
                    value={document.terms.propertyAddress || ''}
                    onChange={(e) =>
                      onUpdateDocument({
                        ...document,
                        terms: { ...document.terms, propertyAddress: e.target.value },
                      })
                    }
                    placeholder="e.g. Flat 402, Oakwood Heights, Indiranagar, Bengaluru - 560038"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
                  />
                </div>
              </div>
            )}

            {/* Custom Clauses Adder */}
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
              <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">
                Special Covenants & Custom Clauses
              </h4>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={customClauseInput}
                  onChange={(e) => setCustomClauseInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddClause()}
                  placeholder="Type an additional custom clause and hit Add..."
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:ring-2 focus:ring-emerald-500/50"
                />
                <button
                  type="button"
                  onClick={handleAddClause}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Clause
                </button>
              </div>

              {document.terms.customClauses && document.terms.customClauses.length > 0 && (
                <div className="space-y-2 pt-2">
                  {document.terms.customClauses.map((clause, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex items-start justify-between gap-2 text-xs text-slate-300"
                    >
                      <span className="font-mono text-slate-500">{idx + 1}.</span>
                      <p className="flex-1">{clause}</p>
                      <button
                        type="button"
                        onClick={() => handleRemoveClause(idx)}
                        className="text-slate-500 hover:text-red-400 p-1 transition-colors"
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

        {/* STEP 4: Review & Finalize */}
        {currentStep === 4 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-bold text-slate-100">Review Draft Specifications</h3>
              <p className="text-xs text-slate-400 mt-1">
                Verify all signatories and legal details before initiating e-Stamp procurement & eSign workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <span className="font-bold text-emerald-400 uppercase text-[10px]">First Party</span>
                <div className="text-sm font-semibold text-slate-200">{document.firstParty.name}</div>
                <div className="text-slate-400">{document.firstParty.address}</div>
                <div className="text-slate-400">Phone: {document.firstParty.phone}</div>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <span className="font-bold text-blue-400 uppercase text-[10px]">Second Party</span>
                <div className="text-sm font-semibold text-slate-200">{document.secondParty.name}</div>
                <div className="text-slate-400">{document.secondParty.address}</div>
                <div className="text-slate-400">Phone: {document.secondParty.phone}</div>
              </div>
            </div>

            <div className="p-4 bg-emerald-950/30 border border-emerald-500/40 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-300 block">Stamp Duty Jurisdiction:</span>
                <strong className="text-emerald-300 text-sm">
                  {document.state} • {formatINR(document.stampDutyAmount)}
                </strong>
              </div>
              <button
                type="button"
                onClick={onProceedToStamping}
                className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-lg cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Proceed to e-Stamping & eSign
              </button>
            </div>
          </div>
        )}

        {/* Wizard Navigation Footer */}
        <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-800">
          <button
            type="button"
            disabled={currentStep === 1}
            onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1) as any)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Previous
          </button>

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => Math.min(4, prev + 1) as any)}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-xl text-xs font-semibold transition-all cursor-pointer"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onProceedToStamping}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg cursor-pointer"
            >
              Finalize Draft & Sign <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
