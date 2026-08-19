'use client';

import React, { useState, useEffect } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { generateLegalDocumentContent } from '@/lib/documentGenerators';
import { EStampCertificateView } from '../estamp/EStampCertificate';
import { AuditTrailCertificateView } from '../audit/AuditTrailCertificate';
import { maskAadhaar, formatDate } from '@/lib/utils';
import { 
  ZoomIn, ZoomOut, Maximize2, Minimize2, FileText, Stamp, 
  Award, ShieldCheck, CheckCircle2, ChevronLeft, ChevronRight,
  Layers, Eye, ScrollText, Download, X, Sparkles 
} from 'lucide-react';

export function A4DocumentCanvas() {
  const { 
    document, 
    activeA4Page, 
    setActiveA4Page, 
    a4Zoom, 
    setA4Zoom,
    setIsStampingModalOpen,
    downloadSealedPdf,
    isGeneratingPdf
  } = useDocument();

  const [viewMode, setViewMode] = useState<'CONTINUOUS_SCROLL' | 'PAGINATED'>('CONTINUOUS_SCROLL');
  const [isFullscreenModalOpen, setIsFullscreenModalOpen] = useState(false);

  const content = generateLegalDocumentContent(document);
  const totalPages = document.status === 'COMPLETED' ? 3 : 2;

  const handleZoomIn = () => setA4Zoom(Math.min(130, a4Zoom + 10));
  const handleZoomOut = () => setA4Zoom(Math.max(70, a4Zoom - 10));
  const handleZoomReset = () => setA4Zoom(100);

  // Close fullscreen on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreenModalOpen) {
        setIsFullscreenModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreenModalOpen]);

  const scrollToPage = (pageNumber: number, containerPrefix = '') => {
    setActiveA4Page(pageNumber);
    const targetId = containerPrefix ? `${containerPrefix}-canvas-page-${pageNumber}` : `canvas-page-${pageNumber}`;
    const targetElement = window.document.getElementById(targetId) || window.document.getElementById(`canvas-page-${pageNumber}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Render Page 1 Component
  const renderPage1 = (idPrefix = '') => (
    <div id={`${idPrefix}canvas-page-1`} className="relative transition-all duration-300 w-full max-w-[850px] mx-auto">
      {document.estamp ? (
        <div id="page-estamp-certificate" className="relative shadow-lg rounded-sm">
          {/* Gold Foil Stamp Badge Overlay */}
          <div className="absolute top-6 right-8 pointer-events-none z-20 flex flex-col items-center justify-center w-24 h-24 rounded-full border-2 border-amber-600 bg-amber-100/90 shadow-md transform rotate-12">
            <div className="w-20 h-20 rounded-full border border-dashed border-amber-700 flex flex-col items-center justify-center text-center p-1">
              <span className="text-[7px] font-bold text-amber-900 uppercase tracking-tight">SECURE DIGITAL STAMP</span>
              <Award className="w-4 h-4 text-amber-800 my-0.5" />
              <span className="text-[6px] font-mono font-bold text-amber-900">GOVT OF INDIA</span>
            </div>
          </div>

          <EStampCertificateView estamp={document.estamp} document={document} />
        </div>
      ) : (
        /* Unstamped Placeholder Page 1 */
        <div className="w-full min-h-[1050px] bg-[#FFFDF9] text-slate-800 p-10 rounded-sm shadow-md flex flex-col justify-between border border-slate-300 font-serif">
          <div className="text-center border-b-2 border-slate-900 pb-5">
            <div className="text-xs font-sans tracking-widest text-slate-500 uppercase mb-1">
              Government Stamp Act & Registration Rail
            </div>
            <h2 className="text-xl sm:text-2xl font-bold uppercase text-slate-900">
              PAGE 1: STATE NON-JUDICIAL E-STAMP CERTIFICATE
            </h2>
            <p className="text-xs font-sans text-amber-800 font-semibold mt-1.5">
              [ Non-Judicial Stamp Duty of ₹{document.stampDutyAmount || 100} Required for {document.state} ]
            </p>
          </div>

          <div className="my-10 p-6 bg-amber-50/80 border-2 border-dashed border-amber-400/80 rounded-xl text-center font-sans space-y-3 max-w-md mx-auto shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto shadow-xs">
              <Stamp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">No State e-Stamp Affixed Yet</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Procure the official e-Stamp certificate to render this instrument legally valid.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (isFullscreenModalOpen) setIsFullscreenModalOpen(false);
                setIsStampingModalOpen(true);
              }}
              className="px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer"
            >
              Procure e-Stamp (₹{document.stampDutyAmount || 100})
            </button>
          </div>

          <div className="text-center font-sans text-[10px] text-slate-400 border-t border-slate-200 pt-3">
            StockHolding Corporation of India Limited (SHCIL) Central Record Keeping Agency
          </div>
        </div>
      )}
    </div>
  );

  // Render Page 2 Component
  const renderPage2 = (idPrefix = '') => (
    <div
      id={`${idPrefix}canvas-page-2`}
      className="w-full max-w-[850px] mx-auto min-h-[1050px] bg-white text-slate-900 p-10 rounded-sm shadow-lg border border-slate-300 font-serif leading-relaxed text-[13px] flex flex-col justify-between"
    >
      <div>
        {/* Header */}
        <div className="text-center border-b-2 border-slate-950 pb-4 mb-5">
          <div className="flex items-center justify-center gap-1.5 text-slate-500 font-sans text-[11px] tracking-widest uppercase mb-1 font-bold">
            <FileText className="w-3.5 h-3.5 text-emerald-800" /> SHEET 2 (ANNEXURE): OPERATIVE COVENANTS & EXECUTION
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-wider text-slate-950 uppercase">
            {content.title}
          </h1>
          <p className="text-xs font-sans text-slate-600 italic mt-0.5">
            {document.estamp 
              ? `Attached to and forming part of State e-Stamp Certificate No. ${document.estamp.certNumber}` 
              : content.subTitle
            }
          </p>
        </div>

        {/* Raw PDF Attachment Visual Rendering */}
        {document.terms.inputMode === 'UPLOAD_RAW_PDF' && document.terms.uploadedPdfFile ? (
          <div className="space-y-4 mb-6">
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-300 text-xs text-emerald-950 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-200/80 text-emerald-900 rounded-xl">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-emerald-950">
                    {document.terms.uploadedPdfFile.fileName}
                  </div>
                  <div className="text-[10px] text-emerald-800 font-mono">
                    Official Attached Instrument ({document.terms.uploadedPdfFile.fileSizeFormatted}) • State e-Stamp Affixed
                  </div>
                </div>
              </div>

              <span className="text-[9px] font-bold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full font-mono uppercase">
                Uploaded Contract Body
              </span>
            </div>

            {/* Document Body Framing Container */}
            <div className="p-6 bg-slate-50/80 rounded-xl border border-slate-300 min-h-[350px] flex flex-col justify-between font-serif text-xs text-slate-800 leading-relaxed shadow-inner">
              <div className="space-y-3">
                <div className="text-center border-b border-slate-200 pb-2">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700">
                    ATTACHED CONTRACT INSTRUMENT BODY
                  </h3>
                  <span className="text-[10px] text-slate-500 font-sans italic">
                    Original clauses and covenants preserved under Evidence Act Sec 65B
                  </span>
                </div>

                <p className="text-justify leading-relaxed">
                  THIS ATTACHED INSTRUMENT constitutes the complete covenants, mutual obligations, and terms executed by and between <strong>{document.parties[0]?.name}</strong> and <strong>{document.parties[1]?.name}</strong> under the laws of <strong>{document.state}</strong>.
                </p>

                <div className="p-3 bg-white rounded-lg border border-slate-200 text-[11px] font-mono text-slate-600 space-y-1">
                  <div>• Source File: {document.terms.uploadedPdfFile.fileName}</div>
                  <div>• Applicable Stamp Duty: ₹{document.stampDutyAmount} ({document.state})</div>
                  <div>• Authenticated Signatories: {document.parties.length} Verified Signers</div>
                  <div>• Digital Authentication: UIDAI Aadhaar X.509 Cryptographic Signatures</div>
                </div>
              </div>

              <div className="text-center pt-4 border-t border-slate-200 text-[10px] text-slate-400 font-sans italic">
                [ The full multi-page original PDF body is securely anchored and digitally signed below ]
              </div>
            </div>
          </div>
        ) : document.terms.customMode === 'UPLOAD_SIDES' && document.terms.uploadedSides && document.terms.uploadedSides.length > 0 ? (
          <div className="space-y-4 mb-6">
            <div className="text-xs font-sans font-bold text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200 flex items-center justify-between">
              <span>Attached Custom Document Sides ({document.terms.uploadedSides.length} Pages/Sides)</span>
              <span className="font-mono text-[10px] text-amber-700">Official Scanned Indenture</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
              {document.terms.uploadedSides.map((side, i) => (
                <div key={side.id || i} className="p-2.5 bg-slate-50 rounded-xl border border-slate-300 space-y-1.5 shadow-xs">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-700 border-b border-slate-200 pb-1">
                    <span>{side.sideLabel}</span>
                    <span className="text-slate-400 font-mono">{side.fileSizeFormatted}</span>
                  </div>
                  {side.fileDataUrl ? (
                    <img
                      src={side.fileDataUrl}
                      alt={side.sideLabel}
                      className="w-full h-44 object-contain bg-white rounded border border-slate-200"
                    />
                  ) : (
                    <div className="h-44 bg-white rounded border border-slate-200 flex items-center justify-center text-xs text-slate-400">
                      [ Scanned Document Page {i + 1} ]
                    </div>
                  )}
                  <div className="text-[10px] text-slate-500 truncate font-mono text-center">
                    {side.fileName}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Standard Legal Clauses & Preamble */
          <>
            {/* Preamble */}
            <div className="mb-3.5 text-justify">
              <p className="font-semibold">{content.preamble}</p>
            </div>

            {/* Recitals & Parties */}
            <div className="space-y-1.5 mb-5 bg-slate-50 p-3 rounded-lg border border-slate-200 font-sans text-xs text-slate-800">
              {content.recitals.map((recital, index) => (
                <p key={index} className="leading-relaxed">
                  {recital}
                </p>
              ))}
            </div>

            {/* Clauses */}
            <div className="space-y-3 mb-5">
              <h3 className="font-sans font-bold text-[11px] uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1">
                TERMS, CONDITIONS & MUTUAL COVENANTS
              </h3>
              {content.clauses.map((clause, idx) => (
                <div key={idx} className="space-y-0.5">
                  <h4 className="font-bold text-slate-900 text-xs">{clause.title}</h4>
                  <p className="text-slate-700 text-xs text-justify leading-relaxed">
                    {clause.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Closing */}
            <div className="pt-2.5 border-t border-slate-300 text-xs font-sans italic text-slate-600 mb-5">
              {content.closing}
            </div>
          </>
        )}
      </div>

      {/* Dynamic N-Party Signatures Grid */}
      <div className="pt-3 border-t-2 border-slate-950 font-sans">
        <div className="text-center font-bold text-xs uppercase tracking-wider text-slate-700 mb-2.5">
          CRYPTOGRAPHIC DIGITAL SIGNATURE MATRIX ({document.parties.length} AUTHENTICATED PARTIES)
        </div>

        <div className={`grid gap-2.5 ${document.parties.length > 2 ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-2'}`}>
          {document.parties.map((party, idx) => (
            <div
              key={party.id || idx}
              className={`p-2.5 rounded-lg border transition-all ${
                party.isSigned
                  ? 'bg-emerald-50/80 border-emerald-500 shadow-xs'
                  : 'bg-slate-50 border-dashed border-slate-300'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] uppercase font-bold text-slate-500">
                  #{idx + 1} {party.label}
                </span>
                {party.isSigned && (
                  <span className="text-[8px] font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                    <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" /> eSigned
                  </span>
                )}
              </div>
              <div className="font-bold text-xs text-slate-900 truncate">{party.name}</div>
              <div className="text-[10px] text-slate-500 mb-1 font-mono">
                {maskAadhaar(party.aadhaar)}
              </div>

              {party.isSigned && party.signDetails ? (
                <div className="bg-white p-2 rounded border border-emerald-200 text-[8px] font-mono text-emerald-950 space-y-0.5 shadow-xs">
                  <div className="font-bold text-emerald-800 flex items-center gap-1">
                    <ShieldCheck className="w-2.5 h-2.5 text-emerald-600" />
                    UIDAI X.509 DSC
                  </div>
                  <div className="truncate">Cert: {party.signDetails.certSerial}</div>
                  <div>CA: C-DAC Licensed Sub-CA</div>
                  <div>Time: {formatDate(party.signedAt || '')}</div>
                </div>
              ) : (
                <div className="py-1.5 text-center text-[10px] text-slate-400 italic">
                  [ Pending Aadhaar eSign ]
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Render Page 3 Component
  const renderPage3 = (idPrefix = '') => (
    <div id={`${idPrefix}canvas-page-3`} className="w-full max-w-[850px] mx-auto min-h-[1050px]">
      <AuditTrailCertificateView document={document} />
    </div>
  );

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col h-full overflow-hidden font-sans">
      {/* Canvas Controls Toolbar */}
      <div className="p-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shadow-xs shrink-0">
        {/* Continuous Scroll vs Single Page Switcher */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-200/70 p-0.5 rounded-lg text-xs">
            <button
              type="button"
              onClick={() => setViewMode('CONTINUOUS_SCROLL')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-bold text-xs transition-all cursor-pointer ${
                viewMode === 'CONTINUOUS_SCROLL'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ScrollText className="w-3.5 h-3.5" /> All Pages
            </button>
            <button
              type="button"
              onClick={() => setViewMode('PAGINATED')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-bold text-xs transition-all cursor-pointer ${
                viewMode === 'PAGINATED'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> Single Page
            </button>
          </div>

          {/* Quick Page Jump Pills */}
          <div className="hidden sm:flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToPage(1)}
              className="px-2 py-0.5 text-xs font-semibold rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 cursor-pointer"
            >
              Page 1: Stamp
            </button>
            <button
              type="button"
              onClick={() => scrollToPage(2)}
              className="px-2 py-0.5 text-xs font-semibold rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 cursor-pointer"
            >
              Page 2: Agreement
            </button>
            {totalPages >= 3 && (
              <button
                type="button"
                onClick={() => scrollToPage(3)}
                className="px-2 py-0.5 text-xs font-semibold rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 cursor-pointer"
              >
                Page 3: Audit
              </button>
            )}
          </div>
        </div>

        {/* Zoom & Full View Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-xs text-slate-600">
            <button
              type="button"
              onClick={handleZoomOut}
              title="Zoom Out"
              className="p-1 rounded hover:bg-white transition-colors cursor-pointer"
            >
              <ZoomOut className="w-3 h-3" />
            </button>
            <span className="font-mono px-1.5 text-[11px] font-semibold text-slate-800">{a4Zoom}%</span>
            <button
              type="button"
              onClick={handleZoomIn}
              title="Zoom In"
              className="p-1 rounded hover:bg-white transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3 h-3" />
            </button>
          </div>

          {/* Full View Button */}
          <button
            type="button"
            onClick={() => setIsFullscreenModalOpen(true)}
            title="Open Fullscreen Document Inspector"
            className="flex items-center gap-1 px-3 py-1 bg-emerald-800 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Full View</span>
          </button>
        </div>
      </div>

      {/* A4 Canvas Scroll Wrapper - Maximized, Edge-to-Edge with clean subtle bg */}
      <div className="flex-1 overflow-y-auto overflow-x-auto p-3 sm:p-4 flex justify-center items-start bg-slate-100/60">
        <div
          id="legal-document-container"
          style={{
            transform: `scale(${a4Zoom / 100})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
          }}
          className="w-full max-w-[850px] transition-transform duration-200 space-y-6 pb-8"
        >
          {/* VIEW MODE 1: CONTINUOUS MULTI-PAGE SCROLL (ALL PAGES WITH STAMP) */}
          {viewMode === 'CONTINUOUS_SCROLL' ? (
            <>
              {/* PAGE 1: State e-Stamp Certificate */}
              <div className="relative">
                <div className="text-center font-mono text-[9px] text-slate-400 uppercase tracking-widest mb-1.5 flex items-center justify-center gap-2">
                  <span className="w-6 h-px bg-slate-300 inline-block" />
                  PAGE 1 • STATE NON-JUDICIAL E-STAMP CERTIFICATE
                  <span className="w-6 h-px bg-slate-300 inline-block" />
                </div>
                {renderPage1()}
              </div>

              {/* PAGE BREAK SEPARATOR */}
              <div className="flex items-center justify-center gap-2 py-1 text-slate-400 font-mono text-[9px]">
                <div className="h-px flex-1 border-b border-dashed border-slate-300" />
                <span>PAGE BREAK • ATTACHED INSTRUMENT CLAUSES</span>
                <div className="h-px flex-1 border-b border-dashed border-slate-300" />
              </div>

              {/* PAGE 2: Agreement Clauses & Multi-Party Signatures */}
              <div className="relative">
                <div className="text-center font-mono text-[9px] text-slate-400 uppercase tracking-widest mb-1.5 flex items-center justify-center gap-2">
                  <span className="w-6 h-px bg-slate-300 inline-block" />
                  PAGE 2 • LEGAL AGREEMENT & {document.parties.length} AADHAAR ESIGN BADGES
                  <span className="w-6 h-px bg-slate-300 inline-block" />
                </div>
                {renderPage2()}
              </div>

              {/* PAGE 3: Audit Trail (If Completed / Sealed) */}
              {totalPages >= 3 && (
                <>
                  <div className="flex items-center justify-center gap-2 py-1 text-slate-400 font-mono text-[9px]">
                    <div className="h-px flex-1 border-b border-dashed border-slate-300" />
                    <span>PAGE BREAK • EVIDENCE ACT AUDIT TRAIL</span>
                    <div className="h-px flex-1 border-b border-dashed border-slate-300" />
                  </div>

                  <div className="relative">
                    <div className="text-center font-mono text-[9px] text-slate-400 uppercase tracking-widest mb-1.5 flex items-center justify-center gap-2">
                      <span className="w-6 h-px bg-slate-300 inline-block" />
                      PAGE 3 • CRYPTOGRAPHIC EVIDENCE & AUDIT LOGS
                      <span className="w-6 h-px bg-slate-300 inline-block" />
                    </div>
                    {renderPage3()}
                  </div>
                </>
              )}
            </>
          ) : (
            /* VIEW MODE 2: SINGLE PAGE FLIP */
            <>
              {activeA4Page === 1 && renderPage1()}
              {activeA4Page === 2 && renderPage2()}
              {activeA4Page === 3 && renderPage3()}
            </>
          )}
        </div>
      </div>

      {/* FULL VIEW MODAL THEATER */}
      {isFullscreenModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex flex-col font-sans text-slate-900 animate-in fade-in duration-200">
          {/* Fullscreen Header Bar */}
          <div className="bg-white px-6 py-3 border-b border-slate-200 flex items-center justify-between shadow-md shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 truncate max-w-md">
                  {document.title} (Full View Inspector)
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">
                  Ref: {document.id} • {document.state} ({document.parties.length} Parties)
                </p>
              </div>
            </div>

            {/* Middle Page Navigation Pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => scrollToPage(1, 'fs')}
                className="px-2.5 py-1 text-xs font-bold rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 shadow-xs cursor-pointer"
              >
                Page 1: e-Stamp
              </button>
              <button
                type="button"
                onClick={() => scrollToPage(2, 'fs')}
                className="px-2.5 py-1 text-xs font-bold rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 shadow-xs cursor-pointer"
              >
                Page 2: Agreement
              </button>
              {totalPages >= 3 && (
                <button
                  type="button"
                  onClick={() => scrollToPage(3, 'fs')}
                  className="px-2.5 py-1 text-xs font-bold rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 shadow-xs cursor-pointer"
                >
                  Page 3: Audit Trail
                </button>
              )}
            </div>

            {/* Right Action & Close Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={isGeneratingPdf}
                onClick={downloadSealedPdf}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {isGeneratingPdf ? 'Compiling PDF...' : 'Download Composed PDF'}
              </button>

              <button
                type="button"
                onClick={() => setIsFullscreenModalOpen(false)}
                title="Exit Full View (ESC)"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer ml-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Fullscreen Body View */}
          <div className="flex-1 overflow-y-auto overflow-x-auto p-6 flex justify-center items-start bg-slate-900/60">
            <div className="w-full max-w-[850px] space-y-6 pb-12">
              {/* Page 1 */}
              <div className="relative">
                <div className="text-center font-mono text-[10px] text-white/80 uppercase tracking-widest mb-1.5 flex items-center justify-center gap-2">
                  <span className="w-6 h-px bg-white/40 inline-block" />
                  PAGE 1 • STATE NON-JUDICIAL E-STAMP CERTIFICATE
                  <span className="w-6 h-px bg-white/40 inline-block" />
                </div>
                {renderPage1('fs-')}
              </div>

              {/* Page Break */}
              <div className="flex items-center justify-center gap-2 py-1 text-white/60 font-mono text-[10px]">
                <div className="h-px flex-1 border-b border-dashed border-white/30" />
                <span>PAGE BREAK • ATTACHED INSTRUMENT CLAUSES</span>
                <div className="h-px flex-1 border-b border-dashed border-white/30" />
              </div>

              {/* Page 2 */}
              <div className="relative">
                <div className="text-center font-mono text-[10px] text-white/80 uppercase tracking-widest mb-1.5 flex items-center justify-center gap-2">
                  <span className="w-6 h-px bg-white/40 inline-block" />
                  PAGE 2 • LEGAL AGREEMENT & {document.parties.length} AADHAAR ESIGN BADGES
                  <span className="w-6 h-px bg-white/40 inline-block" />
                </div>
                {renderPage2('fs-')}
              </div>

              {/* Page 3 */}
              {totalPages >= 3 && (
                <>
                  <div className="flex items-center justify-center gap-2 py-1 text-white/60 font-mono text-[10px]">
                    <div className="h-px flex-1 border-b border-dashed border-white/30" />
                    <span>PAGE BREAK • EVIDENCE ACT AUDIT TRAIL</span>
                    <div className="h-px flex-1 border-b border-dashed border-white/30" />
                  </div>

                  <div className="relative">
                    <div className="text-center font-mono text-[10px] text-white/80 uppercase tracking-widest mb-1.5 flex items-center justify-center gap-2">
                      <span className="w-6 h-px bg-white/40 inline-block" />
                      PAGE 3 • CRYPTOGRAPHIC EVIDENCE & AUDIT LOGS
                      <span className="w-6 h-px bg-white/40 inline-block" />
                    </div>
                    {renderPage3('fs-')}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
