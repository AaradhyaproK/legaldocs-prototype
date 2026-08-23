'use client';

import React, { useState, useMemo } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { DocumentType } from '@/types';
import { INDIAN_STATES, DOCUMENT_CATEGORIES, ALL_DOCUMENT_METAS, DocumentFrameworkMeta, NASHIK_RENT_AGREEMENT_SAMPLE } from '@/lib/sampleData';
import { formatINR, formatAadhaarInput, maskAadhaar } from '@/lib/utils';
import { 
  FileText, Users, Landmark, PenTool, Send, 
  Building, Building2, ShieldCheck, CheckCircle2, 
  ArrowRight, ArrowLeft, Plus, Trash2, Sparkles, 
  Lock, Check, Clock, UserCheck, Stamp, ChevronRight,
  UserPlus, Edit3, FileCode, UploadCloud, Eye, FileUp,
  Shield, CheckCheck, Scale, BadgeCheck, FileCheck, Search,
  Briefcase, DollarSign, Handshake, ScrollText, Layers, Tag,
  AlertCircle, Receipt
} from 'lucide-react';
import confetti from 'canvas-confetti';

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
    setIsCelebrationModalOpen,
    formulateDocumentWithAI
  } = useDocument();

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [customClauseText, setCustomClauseText] = useState('');
  const [sameAsUserParty1, setSameAsUserParty1] = useState(false);
  const [targetLanguage, setTargetLanguage] = useState<'en' | 'mr' | 'hi'>(
    document.terms.documentLanguage || 'en'
  );
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [aiStatusMessage, setAiStatusMessage] = useState('');

  const handleLoadNashikSamplePdf = () => {
    setIsAiProcessing(true);
    setAiStatusMessage('Processing Sample_Rent_Agreement_Nashik_Fictional.pdf (4.4 KB) with Gemini AI...');

    setTimeout(() => {
      updateDocument({
        ...NASHIK_RENT_AGREEMENT_SAMPLE,
        updatedAt: new Date().toISOString(),
      });
      setIsAiProcessing(false);
      setActiveStep(3);
    }, 500);
  };

  const handleFileUploadAndFormulate = async (file: File, lang: 'en' | 'mr' | 'hi') => {
    setIsAiProcessing(true);
    setAiStatusMessage(`Reading document ${file.name}...`);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const fileDataUrl = event.target?.result as string;
      updateTerms({
        inputMode: 'UPLOAD_RAW_PDF',
        documentLanguage: lang,
        uploadedPdfFile: {
          fileName: file.name,
          fileSizeFormatted: `${(file.size / 1024).toFixed(1)} KB`,
          fileDataUrl: fileDataUrl,
          uploadedAt: new Date().toISOString(),
        },
      });

      setAiStatusMessage(
        `Extracting text & formulating legal instrument with Gemini AI in ${
          lang === 'mr' ? 'Marathi (मराठी)' : lang === 'hi' ? 'Hindi (हिंदी)' : 'English'
        }...`
      );

      const success = await formulateDocumentWithAI(
        { fileDataUrl, fileName: file.name },
        lang
      );

      setIsAiProcessing(false);
      if (success) {
        setActiveStep(3);
      }
    };
    reader.readAsDataURL(file);
  };

  const steps = [
    { id: 1, title: '1. Select Template', icon: FileText, desc: 'Choose Framework' },
    { id: 2, title: '2. Signatories KYC', icon: Users, desc: 'Authenticated Signers' },
    { id: 3, title: '3. Terms & Covenants', icon: Landmark, desc: 'Clauses & Duty' },
    { id: 4, title: '4. e-Stamp & eSign', icon: PenTool, desc: 'Execution Hub' },
    { id: 5, title: '5. Certified Dispatch', icon: Send, desc: 'Multi-Channel Delivery' },
  ];

  // Filter templates by category and search term
  const filteredTemplates = useMemo(() => {
    return ALL_DOCUMENT_METAS.filter((meta) => {
      const matchesCat = selectedCategory === 'ALL' || meta.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        meta.title.toLowerCase().includes(q) || 
        meta.description.toLowerCase().includes(q) || 
        meta.legalAct.toLowerCase().includes(q) ||
        meta.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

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

  // Helper icon for categories
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'REAL_ESTATE': return <Building className="w-5 h-5" />;
      case 'CORPORATE': return <ShieldCheck className="w-5 h-5" />;
      case 'HR': return <Briefcase className="w-5 h-5" />;
      case 'FINANCE': return <Landmark className="w-5 h-5" />;
      case 'STATUTORY': return <Scale className="w-5 h-5" />;
      case 'BESPOKE': return <Edit3 className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  // Helper icon for card badges
  const getBadgeIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-3 h-3 text-emerald-700 shrink-0" />;
      case 'Building': return <Building className="w-3 h-3 text-emerald-700 shrink-0" />;
      case 'Building2': return <Building2 className="w-3 h-3 text-teal-700 shrink-0" />;
      case 'Landmark': return <Landmark className="w-3 h-3 text-amber-700 shrink-0" />;
      case 'ShieldCheck': return <ShieldCheck className="w-3 h-3 text-blue-700 shrink-0" />;
      case 'Users': return <Users className="w-3 h-3 text-cyan-700 shrink-0" />;
      case 'Handshake': return <Handshake className="w-3 h-3 text-sky-700 shrink-0" />;
      case 'Briefcase': return <Briefcase className="w-3 h-3 text-violet-700 shrink-0" />;
      case 'FileCode': return <FileCode className="w-3 h-3 text-teal-700 shrink-0" />;
      case 'DollarSign': return <DollarSign className="w-3 h-3 text-amber-700 shrink-0" />;
      case 'ScrollText': return <ScrollText className="w-3 h-3 text-purple-700 shrink-0" />;
      case 'Scale': return <Scale className="w-3 h-3 text-purple-700 shrink-0" />;
      case 'Shield': return <Shield className="w-3 h-3 text-slate-700 shrink-0" />;
      case 'Edit3': return <Edit3 className="w-3 h-3 text-amber-700 shrink-0" />;
      default: return <Tag className="w-3 h-3 text-slate-600 shrink-0" />;
    }
  };

  return (
    <div className={`text-slate-900 overflow-hidden flex flex-col h-full font-sans ${isFullWidthDrafting ? 'bg-white' : 'bg-white border border-slate-200 rounded-xl shadow-xs'}`}>
      {/* Stepper Top Header */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-1 max-w-full">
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
        
        {/* STEP 1: Full-Screen Executive Template Grid & Categories */}
        {activeStep === 1 && (
          <div className="space-y-6 max-w-[1300px] mx-auto">
            {/* Header banner */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Choose Legal Document Framework
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Select a statutory template or upload a document to formulate with Gemini AI in English, Marathi, or Hindi.
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full self-start sm:self-center shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>100% IT Act 2000 & Evidence Act Compliant</span>
              </div>
            </div>

            {/* AI DOCUMENT FORMULATOR & LANGUAGE TRANSLATION CARD */}
            <div className="p-6 bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white rounded-3xl shadow-lg border border-emerald-700/40 relative overflow-hidden space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" /> Gemini AI Powered
                    </span>
                    <span className="text-xs text-slate-400 font-mono">v1beta gemini-flash-latest</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-100">
                    Upload PDF / Document & Formulate Legal Instrument
                  </h3>
                  <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                    Upload any contract draft or scanned document. Gemini AI will extract text, format Preamble, Recitals, and Operative Clauses, and translate into your chosen legal language.
                  </p>
                </div>

                {/* Target Language Selector */}
                <div className="bg-slate-900/90 p-2 rounded-2xl border border-slate-700/80 flex flex-col space-y-1.5 shrink-0 min-w-[220px]">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">
                    Select Output Language:
                  </span>
                  <div className="grid grid-cols-3 gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setTargetLanguage('en');
                        updateTerms({ documentLanguage: 'en' });
                      }}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                        targetLanguage === 'en'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTargetLanguage('mr');
                        updateTerms({ documentLanguage: 'mr' });
                      }}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                        targetLanguage === 'mr'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      मराठी
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTargetLanguage('hi');
                        updateTerms({ documentLanguage: 'hi' });
                      }}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                        targetLanguage === 'hi'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      हिंदी
                    </button>
                  </div>
                </div>
              </div>

              {/* File Upload Box */}
              {isAiProcessing ? (
                <div className="p-6 bg-slate-900/80 rounded-2xl border border-emerald-500/50 flex flex-col items-center justify-center space-y-3 text-center animate-pulse">
                  <div className="w-10 h-10 rounded-full border-4 border-emerald-400 border-t-transparent animate-spin" />
                  <div className="text-sm font-bold text-emerald-300">{aiStatusMessage}</div>
                  <div className="text-xs text-slate-400">Powered by Gemini AI • Legally Structured Output</div>
                </div>
              ) : (
                <label className="flex items-center justify-between p-4 bg-slate-900/60 hover:bg-slate-900/90 border border-slate-700/80 border-dashed rounded-2xl cursor-pointer transition-all group">
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 bg-emerald-950 border border-emerald-700/60 rounded-xl text-emerald-400 group-hover:scale-105 transition-transform">
                      <UploadCloud className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-200">
                        Drop or Click to Upload PDF / Word Instrument
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Supports PDF, DOCX, Scanned PNG/JPG. Automatic text extraction & translation into {targetLanguage === 'mr' ? 'Marathi' : targetLanguage === 'hi' ? 'Hindi' : 'English'}.
                      </div>
                    </div>
                  </div>

                  <div className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-md transition-all">
                    <span>Process with Gemini AI</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>

                  <input
                    type="file"
                    accept="application/pdf,image/*,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        handleFileUploadAndFormulate(file, targetLanguage);
                      }
                    }}
                  />
                </label>
              )}

              {/* Quick Sample Trigger Button */}
              <div className="flex flex-col sm:flex-row items-center justify-between pt-2 border-t border-slate-800/80 gap-2 text-xs">
                <span className="text-[11px] text-slate-400 font-medium">Or test instantly with attached instrument sample:</span>
                <button
                  type="button"
                  onClick={handleLoadNashikSamplePdf}
                  className="px-3.5 py-1.5 bg-emerald-900/90 hover:bg-emerald-800 text-emerald-200 border border-emerald-600/60 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Load Sample_Rent_Agreement_Nashik_Fictional.pdf (4.4 KB)</span>
                </button>
              </div>
            </div>

            {/* Category Filter Tabs & Search Bar */}
            <div className="space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                {/* Categories Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
                  {DOCUMENT_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Search input */}
                <div className="relative min-w-[240px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search 16+ legal deeds..."
                    className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-xs font-bold"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Comprehensive Template Grid */}
            {filteredTemplates.length === 0 ? (
              <div className="text-center p-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300 space-y-2">
                <Search className="w-8 h-8 text-slate-400 mx-auto" />
                <h3 className="font-bold text-slate-800 text-sm">No legal document matched "{searchQuery}"</h3>
                <p className="text-xs text-slate-500">Try searching for rental, lease, employment, NDA, loan, power of attorney, or affidavit.</p>
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setSelectedCategory('ALL'); }}
                  className="px-3 py-1.5 bg-emerald-800 text-white rounded-xl text-xs font-bold mt-2 cursor-pointer"
                >
                  View All Frameworks
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {filteredTemplates.map((meta) => {
                  const isSelected = document.type === meta.type;

                  return (
                    <div
                      key={meta.type}
                      onClick={() => loadPreset(meta.type)}
                      className={`p-5 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between group ${
                        isSelected
                          ? 'bg-emerald-50/70 border-emerald-600 ring-4 ring-emerald-500/10 shadow-lg'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 hover:shadow-md'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3.5">
                          <div className={`p-2.5 rounded-2xl border group-hover:scale-105 transition-transform ${
                            isSelected ? 'bg-emerald-800 text-white border-emerald-700' : 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}>
                            {getCategoryIcon(meta.category)}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${meta.badgeColor}`}>
                              {getBadgeIcon(meta.badgeIcon)}
                              <span>{meta.badge}</span>
                            </span>
                            {isSelected && (
                              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                            )}
                          </div>
                        </div>

                        <h3 className="font-extrabold text-sm sm:text-base text-slate-900 line-clamp-1">
                          {meta.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-3">
                          {meta.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-200/80 space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                          <span>{meta.dutyEstimate}</span>
                          <span className="font-bold text-emerald-800">{meta.signersCountTag} →</span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono truncate flex items-center gap-1">
                          <Scale className="w-3 h-3 text-slate-400 shrink-0" />
                          <span>{meta.legalAct}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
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
                  onClick={() => addParty(`Signatory ${document.parties.length + 1}`)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Add Signatory (+₹20 eSign)</span>
                </button>
              </div>
            </div>

            {/* Dynamic Signatories Count & Transparent Pricing Banner */}
            <div className="p-4 bg-emerald-50/90 rounded-2xl border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-200/70 text-emerald-900 rounded-xl">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-extrabold text-emerald-950 flex items-center gap-2">
                    <span>{document.parties.length} Configured Signatories</span>
                    <span className="font-mono text-[11px] bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full font-bold">
                      Aadhaar eSign Cost: ₹{document.parties.length * 20} (₹20/signer)
                    </span>
                  </div>
                  <p className="text-emerald-800 text-[11px] mt-0.5">
                    Standard plan includes 2 Signatories. Additional parties are charged at exact pass-through UIDAI DSC cost (₹20 each).
                  </p>
                </div>
              </div>

              {/* Quick Fill Toggle */}
              <label className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-emerald-300 cursor-pointer shadow-2xs self-start sm:self-center">
                <input
                  type="checkbox"
                  checked={sameAsUserParty1}
                  onChange={(e) => handleToggleSameAsUser(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-700 accent-emerald-700 cursor-pointer"
                />
                <span className="text-[11px] font-bold text-slate-800">Autofill Verified KYC</span>
              </label>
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
                        {party.isSigned ? 'Signed ✅' : 'Pending eSign (₹20)'}
                      </span>
                      {document.parties.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeParty(party.id)}
                          title="Remove Signatory"
                          className="p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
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

            {/* State Jurisdiction & Stamp Duty */}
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
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <FileUp className="w-5 h-5 text-emerald-700" />
                      <h3 className="font-extrabold text-base text-slate-900">Upload PDF / Word Legal Instrument</h3>
                    </div>
                    <p className="text-xs text-slate-500">
                      Gemini AI will extract text, structure legal clauses, and apply e-Stamp & Aadhaar eSign.
                    </p>
                  </div>

                  {/* Target Language selector */}
                  <div className="bg-slate-100 p-1.5 rounded-xl border border-slate-200 flex items-center gap-1 shrink-0">
                    <span className="text-[10px] font-bold text-slate-500 uppercase px-1">Language:</span>
                    <button
                      type="button"
                      onClick={() => {
                        setTargetLanguage('en');
                        updateTerms({ documentLanguage: 'en' });
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        targetLanguage === 'en' ? 'bg-emerald-800 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTargetLanguage('mr');
                        updateTerms({ documentLanguage: 'mr' });
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        targetLanguage === 'mr' ? 'bg-emerald-800 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      मराठी
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTargetLanguage('hi');
                        updateTerms({ documentLanguage: 'hi' });
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        targetLanguage === 'hi' ? 'bg-emerald-800 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      हिंदी
                    </button>
                  </div>
                </div>

                {isAiProcessing ? (
                  <div className="p-8 bg-emerald-50/70 rounded-2xl border border-emerald-300 flex flex-col items-center justify-center space-y-3 text-center animate-pulse">
                    <div className="w-10 h-10 rounded-full border-4 border-emerald-600 border-t-transparent animate-spin" />
                    <div className="text-sm font-bold text-emerald-900">{aiStatusMessage}</div>
                    <div className="text-xs text-slate-500">Gemini Flash Legal Engine Processing...</div>
                  </div>
                ) : document.terms.uploadedPdfFile ? (
                  <div className="space-y-4">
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
                            {document.terms.uploadedPdfFile.fileSizeFormatted} • Uploaded & Ready
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (document.terms.uploadedPdfFile) {
                              setIsAiProcessing(true);
                              setAiStatusMessage(`Formulating with Gemini AI...`);
                              formulateDocumentWithAI(
                                {
                                  fileDataUrl: document.terms.uploadedPdfFile.fileDataUrl,
                                  fileName: document.terms.uploadedPdfFile.fileName,
                                },
                                targetLanguage
                              ).finally(() => setIsAiProcessing(false));
                            }
                          }}
                          className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center gap-1"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Formulate with Gemini AI ({targetLanguage === 'mr' ? 'Marathi' : targetLanguage === 'hi' ? 'Hindi' : 'English'})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => updateTerms({ uploadedPdfFile: undefined })}
                          className="p-2 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-300 rounded-2xl hover:bg-emerald-50/40 cursor-pointer transition-colors">
                      <UploadCloud className="w-10 h-10 text-emerald-700 mb-2" />
                      <span className="text-sm font-bold text-slate-800">Click to Select PDF / Word File</span>
                      <span className="text-xs text-slate-400 mt-1">Supports .PDF, .DOCX, Scanned PNG/JPG (Up to 25MB)</span>
                      <input
                        type="file"
                        accept="application/pdf,image/*,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleFileUploadAndFormulate(file, targetLanguage);
                          }
                        }}
                      />
                    </label>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-600 font-medium">Or load sample attached instrument:</span>
                      <button
                        type="button"
                        onClick={handleLoadNashikSamplePdf}
                        className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Load Sample_Rent_Agreement_Nashik_Fictional.pdf (4.4 KB)</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* DYNAMIC STRUCTURED FORMS PER DOCUMENT TYPE */
              <div className="space-y-6">
                
                {/* 1. Real Estate (Rental, Leave & License, Commercial Lease) */}
                {(document.type === 'RENTAL_AGREEMENT' || document.type === 'LEAVE_AND_LICENSE' || document.type === 'COMMERCIAL_LEASE') && (
                  <div className="p-6 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-4">
                    <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700">
                      Property & Financial Terms
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Monthly Rent / License Fee (₹)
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
                        Demised Property Address & Description
                      </label>
                      <input
                        type="text"
                        value={document.terms.propertyAddress || ''}
                        onChange={(e) => updateTerms({ propertyAddress: e.target.value })}
                        placeholder="e.g. Flat 402, Oakwood Heights, Bandra West, Mumbai - 400050"
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500/40"
                      />
                    </div>
                  </div>
                )}

                {/* 2. Real Estate Sale Agreement */}
                {document.type === 'SALE_AGREEMENT' && (
                  <div className="p-6 bg-amber-50/60 rounded-2xl border border-amber-300 space-y-4">
                    <h3 className="font-bold text-xs uppercase tracking-wider text-amber-950">
                      Property Conveyance & Consideration Terms
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Total Agreed Sale Consideration (₹)</label>
                        <input
                          type="number"
                          value={document.terms.totalSaleConsideration || 14500000}
                          onChange={(e) => updateTerms({ totalSaleConsideration: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Earnest Money Token Paid (₹)</label>
                        <input
                          type="number"
                          value={document.terms.tokenAdvanceAmount || 1500000}
                          onChange={(e) => updateTerms({ tokenAdvanceAmount: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Cadastral Survey / Plot CTS No.</label>
                        <input
                          type="text"
                          value={document.terms.surveyPlotNumber || 'CTS Survey No. 408/2A'}
                          onChange={(e) => updateTerms({ surveyPlotNumber: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Target Possession & Deed Registration Date</label>
                        <input
                          type="date"
                          value={document.terms.possessionTargetDate || '2026-12-31'}
                          onChange={(e) => updateTerms({ possessionTargetDate: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Founders Agreement & Partnership */}
                {(document.type === 'FOUNDERS_AGREEMENT' || document.type === 'PARTNERSHIP_DEED') && (
                  <div className="p-6 bg-indigo-50/60 rounded-2xl border border-indigo-200 space-y-4">
                    <h3 className="font-bold text-xs uppercase tracking-wider text-indigo-950">
                      Co-Founder Equity & Partnership Governance
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Firm / Venture Entity Name</label>
                        <input
                          type="text"
                          value={document.terms.firmName || ''}
                          onChange={(e) => updateTerms({ firmName: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Equity Split / Profit Ratio</label>
                        <input
                          type="text"
                          value={document.terms.equitySplitRatio || document.terms.profitSharingRatio || '50% : 50%'}
                          onChange={(e) => updateTerms({ equitySplitRatio: e.target.value, profitSharingRatio: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Reverse Vesting Schedule (Months)</label>
                        <input
                          type="number"
                          value={document.terms.vestingPeriodMonths || 48}
                          onChange={(e) => updateTerms({ vestingPeriodMonths: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Cliff Period (Months)</label>
                        <input
                          type="number"
                          value={document.terms.cliffMonths || 12}
                          onChange={(e) => updateTerms({ cliffMonths: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. HR & Employment / Consultancy */}
                {(document.type === 'EMPLOYMENT_CONTRACT' || document.type === 'CONSULTANCY_AGREEMENT') && (
                  <div className="p-6 bg-teal-50/60 rounded-2xl border border-teal-200 space-y-4">
                    <h3 className="font-bold text-xs uppercase tracking-wider text-teal-950">
                      Designation, Compensation & Notice Period
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Designation / Role Title</label>
                        <input
                          type="text"
                          value={document.terms.designation || ''}
                          onChange={(e) => updateTerms({ designation: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Annual CTC / Retainer Package (₹)</label>
                        <input
                          type="number"
                          value={document.terms.annualCtcOrRetainer || 0}
                          onChange={(e) => updateTerms({ annualCtcOrRetainer: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Monthly Salary (₹)</label>
                        <input
                          type="number"
                          value={document.terms.monthlySalary || 0}
                          onChange={(e) => updateTerms({ monthlySalary: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Probation (Months)</label>
                        <input
                          type="number"
                          value={document.terms.probationMonths || 3}
                          onChange={(e) => updateTerms({ probationMonths: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Notice Period (Days)</label>
                        <input
                          type="number"
                          value={document.terms.noticePeriodDays || 60}
                          onChange={(e) => updateTerms({ noticePeriodDays: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. Loan Agreement & Promissory Note */}
                {document.type === 'LOAN_AGREEMENT' && (
                  <div className="p-6 bg-amber-50/70 rounded-2xl border border-amber-300 space-y-4">
                    <h3 className="font-bold text-xs uppercase tracking-wider text-amber-950">
                      Loan Principal, Interest & Promissory Repayment
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Loan Principal Amount (₹)</label>
                        <input
                          type="number"
                          value={document.terms.loanPrincipal || 1000000}
                          onChange={(e) => updateTerms({ loanPrincipal: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Interest Rate (% p.a.)</label>
                        <input
                          type="number"
                          value={document.terms.interestRateAnnual || 12}
                          onChange={(e) => updateTerms({ interestRateAnnual: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Tenure (Months)</label>
                        <input
                          type="number"
                          value={document.terms.repaymentTenureMonths || 24}
                          onChange={(e) => updateTerms({ repaymentTenureMonths: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Loan Purpose</label>
                      <input
                        type="text"
                        value={document.terms.purpose || 'Business expansion & working capital'}
                        onChange={(e) => updateTerms({ purpose: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                      />
                    </div>
                  </div>
                )}

                {/* 6. Power of Attorney */}
                {document.type === 'POWER_OF_ATTORNEY' && (
                  <div className="p-6 bg-purple-50/70 rounded-2xl border border-purple-200 space-y-4">
                    <h3 className="font-bold text-xs uppercase tracking-wider text-purple-950">
                      Power of Attorney Scope & Delegated Authority
                    </h3>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Scope of Authority</label>
                      <select
                        value={document.terms.scopeOfAuthority || 'General All-Inclusive Powers'}
                        onChange={(e) => updateTerms({ scopeOfAuthority: e.target.value as any })}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                      >
                        <option value="General All-Inclusive Powers">General All-Inclusive Powers (GPA)</option>
                        <option value="Special Property / Litigation Only">Special Property / Litigation Only (SPA)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Delegated Powers Specification</label>
                      <textarea
                        rows={3}
                        value={document.terms.attorneyPowers || ''}
                        onChange={(e) => updateTerms({ attorneyPowers: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl p-3 text-xs text-slate-900"
                      />
                    </div>
                  </div>
                )}

                {/* 7. Affidavit */}
                {document.type === 'AFFIDAVIT' && (
                  <div className="p-6 bg-purple-50/70 rounded-2xl border border-purple-200 space-y-4">
                    <h3 className="font-bold text-xs uppercase tracking-wider text-purple-950">
                      Sworn Truth Affirmation & Age Verification
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Deponent Age</label>
                        <input
                          type="number"
                          value={document.terms.deponentAge || 38}
                          onChange={(e) => updateTerms({ deponentAge: Number(e.target.value) })}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Sworn Statement of Truth</label>
                        <textarea
                          rows={3}
                          value={document.terms.declarationText || ''}
                          onChange={(e) => updateTerms({ declarationText: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded-xl p-3 text-xs text-slate-900"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 8. Bespoke Custom Drafter */}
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
                      <label className="block text-xs font-bold text-slate-700 mb-1">Legal Body & Bespoke Clauses</label>
                      <textarea
                        rows={8}
                        value={document.terms.customDocumentBody || ''}
                        onChange={(e) => updateTerms({ customDocumentBody: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl p-3.5 text-xs font-serif text-slate-900 leading-relaxed"
                      />
                    </div>
                  </div>
                )}

                {/* Universal Custom Clauses Adder */}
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
            {/* Polished Header with clean Lucide icons */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3.5">
              <div className="flex items-start gap-2.5">
                <div className="p-2 bg-emerald-100/80 text-emerald-800 rounded-xl mt-0.5 shrink-0 border border-emerald-200">
                  <Stamp className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900">Execution Hub: e-Stamp & eSign</h3>
                    <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full border border-slate-200">
                      Step 4 of 4
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Execute State e-Stamping on Page 1 and multi-party UIDAI signatures for all {document.parties.length} parties.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveStep(3)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors cursor-pointer self-start sm:self-center shrink-0 shadow-2xs"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-slate-600" />
                <span>Edit Details</span>
              </button>
            </div>

            {/* Step 1 of 2: Compulsory State e-Stamp Tile */}
            <div className={`p-4 sm:p-5 rounded-2xl border transition-all ${
              document.estamp 
                ? 'bg-emerald-50/60 border-emerald-300 shadow-2xs' 
                : 'bg-slate-50 border-slate-300 hover:border-slate-400 shadow-xs'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${
                    document.estamp 
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
                      : 'bg-white text-slate-800 border-slate-200'
                  }`}>
                    <Stamp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md font-mono bg-white border border-slate-200 text-slate-700">
                        Step 1
                      </span>
                      <h4 className="font-extrabold text-sm text-slate-900">State e-Stamp Certificate</h4>
                    </div>
                    <span className="text-xs text-slate-500 block mt-0.5">
                      {document.estamp 
                        ? `Affixed on Page 1 • Certificate: ${document.estamp.certNumber}`
                        : `Jurisdiction: ${document.state} • Duty Amount: ${formatINR(document.stampDutyAmount)}`
                      }
                    </span>
                  </div>
                </div>

                {document.estamp ? (
                  <span className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1.5 self-start sm:self-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Affixed & Validated
                  </span>
                ) : (
                  <span className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1.5 self-start sm:self-center">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-700" /> Payment Pending
                  </span>
                )}
              </div>

              {!document.estamp ? (
                <div className="pt-3 space-y-3">
                  {/* Clean micro-specs */}
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-400 block uppercase font-mono">Duty Rate</span>
                      <span className="font-bold text-slate-900 font-mono text-sm">{formatINR(document.stampDutyAmount)}</span>
                    </div>
                    <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-400 block uppercase font-mono">State</span>
                      <span className="font-bold text-slate-900 truncate block text-xs">{document.state}</span>
                    </div>
                    <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-400 block uppercase font-mono">Treasury CRA</span>
                      <span className="font-bold text-slate-900 block text-xs">SHCIL Pass-through</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsStampingModalOpen(true)}
                    className="w-full py-3 px-4 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Stamp className="w-4 h-4 text-emerald-200" />
                    <span>Procure State e-Stamp ({formatINR(document.stampDutyAmount)})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="pt-3">
                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                    <div className="p-2 bg-white rounded-xl border border-emerald-200">
                      <span className="text-[9px] text-slate-400 block uppercase">Cert Number</span>
                      <span className="font-bold text-slate-900 truncate block text-xs">{document.estamp.certNumber}</span>
                    </div>
                    <div className="p-2 bg-white rounded-xl border border-emerald-200">
                      <span className="text-[9px] text-slate-400 block uppercase">GRN Ref</span>
                      <span className="font-bold text-emerald-800 truncate block text-xs">{document.estamp.grnNumber}</span>
                    </div>
                    <div className="p-2 bg-white rounded-xl border border-emerald-200">
                      <span className="text-[9px] text-slate-400 block uppercase">Face Value</span>
                      <span className="font-bold text-slate-900 block text-xs">{formatINR(document.estamp.stampDuty)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Step 2 of 2: Multi-Party Aadhaar eSign Matrix */}
            <div className={`p-4 sm:p-5 rounded-2xl border transition-all ${
              !document.estamp 
                ? 'bg-slate-50 border-slate-200' 
                : 'bg-emerald-50/40 border-emerald-300 shadow-2xs'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${
                    !document.estamp 
                      ? 'bg-white text-slate-400 border-slate-200' 
                      : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                  }`}>
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md font-mono bg-white border border-slate-200 text-slate-700">
                        Step 2
                      </span>
                      <h4 className="font-extrabold text-sm text-slate-900">
                        Aadhaar eSign Matrix ({document.parties.filter(p => p.isSigned).length}/{document.parties.length} Signed)
                      </h4>
                    </div>
                    <span className="text-xs text-slate-500 block mt-0.5">
                      {!document.estamp 
                        ? 'Unlocked automatically upon Step 1 stamp procurement'
                        : 'UIDAI X.509 Cryptographic Digital Signatures'
                      }
                    </span>
                  </div>
                </div>

                {!document.estamp ? (
                  <span className="text-[10px] font-bold text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-full flex items-center gap-1.5 self-start sm:self-center shadow-2xs">
                    <Lock className="w-3 h-3 text-slate-400" /> Locked
                  </span>
                ) : document.parties.every(p => p.isSigned) ? (
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-full flex items-center gap-1.5 self-start sm:self-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> All Parties Signed
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={fastSignBoth}
                    className="text-xs text-emerald-800 hover:text-emerald-900 font-bold flex items-center gap-1.5 cursor-pointer bg-emerald-100 px-3 py-1.5 rounded-xl border border-emerald-300 transition-colors self-start sm:self-center shadow-2xs"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Fast-Sign All ({document.parties.length})</span>
                  </button>
                )}
              </div>

              {/* All Parties List */}
              <div className="pt-3 space-y-2.5">
                {document.parties.map((party, idx) => (
                  <div
                    key={party.id || idx}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 shadow-2xs transition-all ${
                      party.isSigned 
                        ? 'bg-white border-emerald-300' 
                        : !document.estamp
                        ? 'bg-white/80 border-slate-200'
                        : 'bg-white border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-slate-700">
                          #{idx + 1}
                        </span>
                        <span className="text-xs font-bold text-slate-900 truncate max-w-[170px]">{party.name}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                        {maskAadhaar(party.aadhaar)} • {party.label}
                      </div>
                    </div>

                    {party.isSigned ? (
                      <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Signed
                      </span>
                    ) : !document.estamp ? (
                      <button
                        type="button"
                        onClick={() => setIsStampingModalOpen(true)}
                        title="Procure State e-Stamp to unlock this eSign"
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 border border-slate-200 rounded-xl text-xs font-medium transition-all cursor-pointer shrink-0 flex items-center gap-1.5 shadow-2xs"
                      >
                        <Lock className="w-3 h-3 text-slate-400" />
                        <span>Locked</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSigningParty(party)}
                        className="px-4 py-1.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-2xs hover:shadow-xs cursor-pointer shrink-0 flex items-center gap-1.5"
                      >
                        <PenTool className="w-3 h-3 text-emerald-200" />
                        <span>eSign</span>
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
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">Certified Distribution Logs</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Automated document distribution receipts and tamper-proof verification.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  confetti({ particleCount: 80, spread: 60, origin: { y: 0.5 } });
                  setIsCelebrationModalOpen(true);
                }}
                className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <FileCheck className="w-3.5 h-3.5 text-emerald-300" />
                <span>View Verification Certificate</span>
              </button>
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
                confetti({
                  particleCount: 100,
                  spread: 70,
                  origin: { y: 0.6 },
                });
                setIsCelebrationModalOpen(true);
              }}
              className="flex items-center gap-2 px-8 py-2.5 bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all cursor-pointer ring-2 ring-emerald-500/20"
            >
              <span>Submit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
