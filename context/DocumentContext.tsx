'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { LegalDocument, DocumentType, Party, SignDetails, DocumentTerms, UploadedDocumentSide } from '@/types';
import { createInitialDocument, DEFAULT_PARTY_1, DEFAULT_PARTY_2 } from '@/lib/sampleData';
import { generateUUID, generatePseudoSHA256 } from '@/lib/utils';
import { generateAndDownloadPdf } from '@/lib/pdfGenerator';
import { useToast } from '@/components/ui/Toast';
import confetti from 'canvas-confetti';

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  isAuthenticated: boolean;
}

interface DocumentContextType {
  document: LegalDocument;
  mainView: 'LANDING' | 'WORKSPACE' | 'ECONOMICS';
  setMainView: (view: 'LANDING' | 'WORKSPACE' | 'ECONOMICS') => void;
  activeStep: 1 | 2 | 3 | 4 | 5;
  setActiveStep: (step: 1 | 2 | 3 | 4 | 5) => void;
  activeA4Page: number;
  setActiveA4Page: (page: number) => void;
  a4Zoom: number;
  setA4Zoom: (zoom: number) => void;
  retailPrice: number;
  setRetailPrice: (price: number) => void;
  isStampingModalOpen: boolean;
  setIsStampingModalOpen: (open: boolean) => void;
  signingParty: Party | null;
  setSigningParty: (party: Party | null) => void;
  isDeliveryDrawerOpen: boolean;
  setIsDeliveryDrawerOpen: (open: boolean) => void;
  isGeneratingPdf: boolean;
  
  // Auth & Verification & Celebration Modals
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isVerifyModalOpen: boolean;
  setIsVerifyModalOpen: (open: boolean) => void;
  isCelebrationModalOpen: boolean;
  setIsCelebrationModalOpen: (open: boolean) => void;
  userProfile: UserProfile;
  loginSimulated: (name: string, phone: string) => void;
  logoutSimulated: () => void;
  
  // Actions
  updateDocument: (doc: Partial<LegalDocument>) => void;
  loadPreset: (type: DocumentType) => void;
  addParty: (label?: string) => void;
  removeParty: (partyId: string) => void;
  updateParty: (roleOrId: string, data: Partial<Party>) => void;
  updateTerms: (terms: Partial<LegalDocument['terms']>) => void;
  addUploadedSide: (side: UploadedDocumentSide) => void;
  removeUploadedSide: (sideId: string) => void;
  procureStamp: (state: string, duty: number) => Promise<boolean>;
  affixSign: (partyId: string, details: SignDetails) => void;
  fastSignBoth: () => Promise<void>;
  triggerDeliveryWebhook: (doc?: LegalDocument) => Promise<void>;
  downloadSealedPdf: () => Promise<void>;
  formulateDocumentWithAI: (
    textOrFile: { text?: string; fileDataUrl?: string; fileName?: string },
    language?: 'en' | 'mr' | 'hi'
  ) => Promise<boolean>;
  resetDocument: () => void;
  startDrafting: (type?: DocumentType) => void;
}

const DocumentContext = createContext<DocumentContextType | undefined>(undefined);

export function DocumentProvider({ children }: { children: ReactNode }) {
  const { showToast } = useToast();
  const [document, setDocument] = useState<LegalDocument>(() => createInitialDocument('RENTAL_AGREEMENT'));
  const [mainView, setMainView] = useState<'LANDING' | 'WORKSPACE' | 'ECONOMICS'>('LANDING');
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [activeA4Page, setActiveA4Page] = useState<number>(1);
  const [a4Zoom, setA4Zoom] = useState<number>(100);
  const [retailPrice, setRetailPrice] = useState<number>(399);
  const [isStampingModalOpen, setIsStampingModalOpen] = useState<boolean>(false);
  const [signingParty, setSigningParty] = useState<Party | null>(null);
  const [isDeliveryDrawerOpen, setIsDeliveryDrawerOpen] = useState<boolean>(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);

  // Auth & Verification & Celebration Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState<boolean>(false);
  const [isCelebrationModalOpen, setIsCelebrationModalOpen] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Aaradhya Pathak',
    phone: '+91 98450 12345',
    email: 'aaradhya@mudrank.in',
    isAuthenticated: false,
  });

  const loginSimulated = useCallback((name: string, phone: string) => {
    setUserProfile({
      name: name || 'Aaradhya Pathak',
      phone: phone || '+91 98450 12345',
      email: `${(name || 'user').toLowerCase().replace(/\s+/g, '.')}@example.com`,
      isAuthenticated: true,
    });
    setIsAuthModalOpen(false);
    setMainView('WORKSPACE');
    showToast({
      title: 'Welcome to Mudrank Studio! 🚀',
      description: `Authenticated as ${name || '+91 98450 12345'}. Ready to draft & stamp.`,
      type: 'success',
    });
  }, [showToast]);

  const logoutSimulated = useCallback(() => {
    setUserProfile((prev) => ({ ...prev, isAuthenticated: false }));
    setMainView('LANDING');
    showToast({
      title: 'Logged Out',
      description: 'You have returned to the Mudrank.in homepage.',
      type: 'info',
    });
  }, [showToast]);

  const startDrafting = useCallback((type: DocumentType = 'RENTAL_AGREEMENT') => {
    if (!userProfile.isAuthenticated) {
      setIsAuthModalOpen(true);
    } else {
      if (type) loadPreset(type);
      setMainView('WORKSPACE');
    }
  }, [userProfile.isAuthenticated]);

  const updateDocument = useCallback((partial: Partial<LegalDocument>) => {
    setDocument((prev) => ({
      ...prev,
      ...partial,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const loadPreset = useCallback((type: DocumentType) => {
    const newDoc = createInitialDocument(type, true);
    setDocument(newDoc);
    setActiveA4Page(1);
    showToast({
      title: `${newDoc.title} Loaded`,
      description: 'Dynamic clauses, parties, and state jurisdiction synchronized.',
      type: 'info',
    });
  }, [showToast]);

  const addParty = useCallback((label: string = 'Co-Signer / Witness') => {
    setDocument((prev) => {
      const newPartyIndex = prev.parties.length + 1;
      const newParty: Party = {
        id: `party-${generateUUID().slice(0, 6)}`,
        role: newPartyIndex === 3 ? 'THIRD_PARTY' : 'WITNESS',
        label: `${label} ${newPartyIndex}`,
        name: `Additional Signatory ${newPartyIndex}`,
        phone: '+91 98765 43210',
        email: `signatory${newPartyIndex}@example.com`,
        aadhaar: '678912345678',
        address: 'Mumbai / Bengaluru / New Delhi',
        isSigned: false,
      };

      const updatedParties = [...prev.parties, newParty];
      return {
        ...prev,
        parties: updatedParties,
        updatedAt: new Date().toISOString(),
      };
    });

    showToast({
      title: 'Signatory Added! 👤',
      description: 'Added new party to multi-signer matrix and agreement recitals.',
      type: 'success',
    });
  }, [showToast]);

  const removeParty = useCallback((partyId: string) => {
    setDocument((prev) => {
      if (prev.parties.length <= 2) {
        showToast({
          title: 'Minimum Signatories Required',
          description: 'A bilateral legal instrument requires at least 2 primary parties.',
          type: 'info',
        });
        return prev;
      }

      const updatedParties = prev.parties.filter((p) => p.id !== partyId && p.role !== partyId);
      return {
        ...prev,
        parties: updatedParties,
        firstParty: updatedParties[0] || prev.firstParty,
        secondParty: updatedParties[1] || prev.secondParty,
        updatedAt: new Date().toISOString(),
      };
    });
  }, [showToast]);

  const updateParty = useCallback((roleOrId: string, data: Partial<Party>) => {
    setDocument((prev) => {
      const updatedParties = prev.parties.map((p) => {
        if (p.id === roleOrId || p.role === roleOrId) {
          return { ...p, ...data };
        }
        return p;
      });

      return {
        ...prev,
        parties: updatedParties,
        firstParty: updatedParties[0] || prev.firstParty,
        secondParty: updatedParties[1] || prev.secondParty,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const updateTerms = useCallback((terms: Partial<LegalDocument['terms']>) => {
    setDocument((prev) => ({
      ...prev,
      terms: { ...prev.terms, ...terms },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const addUploadedSide = useCallback((side: UploadedDocumentSide) => {
    setDocument((prev) => {
      const existing = prev.terms.uploadedSides || [];
      return {
        ...prev,
        terms: {
          ...prev.terms,
          customMode: 'UPLOAD_SIDES',
          uploadedSides: [...existing, side],
        },
        updatedAt: new Date().toISOString(),
      };
    });

    showToast({
      title: `${side.sideLabel} Attached! 📄`,
      description: `Uploaded "${side.fileName}" to custom legal instrument canvas.`,
      type: 'success',
    });
  }, [showToast]);

  const removeUploadedSide = useCallback((sideId: string) => {
    setDocument((prev) => ({
      ...prev,
      terms: {
        ...prev.terms,
        uploadedSides: (prev.terms.uploadedSides || []).filter((s) => s.id !== sideId),
      },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const formulateDocumentWithAI = useCallback(async (
    textOrFile: { text?: string; fileDataUrl?: string; fileName?: string },
    language: 'en' | 'mr' | 'hi' = 'en'
  ) => {
    try {
      showToast({
        title: 'Gemini AI Extracting & Drafting... 🤖',
        description: `Formulating legal document in ${language === 'mr' ? 'Marathi (मराठी)' : language === 'hi' ? 'Hindi (हिंदी)' : 'English'}...`,
        type: 'info',
      });

      const res = await fetch('/api/gemini/formulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: textOrFile.text,
          fileDataUrl: textOrFile.fileDataUrl,
          fileName: textOrFile.fileName,
          language,
        }),
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Failed to formulate document with Gemini AI');
      }

      const docData = data.documentData;

      // Extract custom clauses text body if returned as list of clauses
      const bodyClausesText = docData.clauses
        ? docData.clauses.map((c: any) => `${c.title}\n${c.body}`).join('\n\n')
        : '';

      setDocument((prev) => {
        // If AI detected parties, update them
        let updatedParties = prev.parties;
        if (docData.parties && Array.isArray(docData.parties) && docData.parties.length > 0) {
          updatedParties = prev.parties.map((p, idx) => {
            const aiP = docData.parties[idx];
            if (aiP) {
              return {
                ...p,
                name: aiP.name && !aiP.name.includes('[') ? aiP.name : p.name,
                label: aiP.label || p.label,
                address: aiP.address && !aiP.address.includes('[') ? aiP.address : p.address,
              };
            }
            return p;
          });
        }

        return {
          ...prev,
          type: 'CUSTOM_DOCUMENT',
          title: docData.title || prev.title,
          parties: updatedParties,
          firstParty: updatedParties[0] || prev.firstParty,
          secondParty: updatedParties[1] || prev.secondParty,
          terms: {
            ...prev.terms,
            isCustomContent: true,
            aiFormulated: true,
            documentLanguage: language,
            customTitle: docData.title,
            customPreamble: docData.preamble,
            customDocumentBody: bodyClausesText,
            recitals: docData.recitals,
            closingText: docData.closing,
          },
          updatedAt: new Date().toISOString(),
        };
      });

      showToast({
        title: 'Gemini Legal Formulation Ready! 📜✨',
        description: `Successfully structured legal instrument in ${language === 'mr' ? 'Marathi' : language === 'hi' ? 'Hindi' : 'English'}.`,
        type: 'success',
      });
      return true;
    } catch (err: any) {
      showToast({
        title: 'AI Formulation Error',
        description: err.message || 'Could not process document with Gemini AI.',
        type: 'error',
      });
      return false;
    }
  }, [showToast]);

  const triggerDeliveryWebhook = useCallback(async (customDoc?: LegalDocument) => {
    const targetDoc = customDoc || document;
    try {
      const res = await fetch('/api/webhooks/esign-completed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ document: targetDoc }),
      });
      const data = await res.json();
      if (data.success) {
        const webhookLog = {
          id: generateUUID(),
          timestamp: new Date().toISOString(),
          url: '/api/webhooks/esign-completed',
          event: 'document.esign.completed',
          status: 200,
          payload: data,
          response: data,
          latencyMs: data._debug?.latencyMs || 140,
        };

        setDocument((prev) => ({
          ...prev,
          status: 'COMPLETED',
          sealedDocumentHash: data.sealedHash,
          webhookLogs: [...prev.webhookLogs, webhookLog],
          deliveryStatus: {
            whatsapp: { dispatched: true, status: 'delivered', messageId: data.dispatch?.whatsapp?.messageId },
            email: { dispatched: true, status: 'delivered', messageId: data.dispatch?.email?.messageId },
          },
          auditTrail: [
            ...prev.auditTrail,
            {
              id: generateUUID(),
              timestamp: new Date().toISOString(),
              action: 'WEBHOOK_DISPATCHED_AND_SEALED',
              actor: 'mudrank.in Automated Webhook Rail',
              ip: '103.21.124.89 (Server Webhook)',
              details: `Multi-channel delivery dispatched (WhatsApp + SendGrid). Sealed SHA-256: ${data.sealedHash?.slice(0, 16)}...`,
              hash: data.sealedHash,
            },
          ],
        }));

        confetti({
          particleCount: 130,
          spread: 80,
          origin: { y: 0.6 },
        });

        setIsCelebrationModalOpen(true);

        showToast({
          title: 'Agreement Fully Executed! 🎉',
          description: 'Document sealed with SHA-256 checksum. WhatsApp & Email delivery confirmed.',
          type: 'success',
        });
      }
    } catch {
      showToast({
        title: 'Webhook Dispatch Error',
        description: 'Failed to notify multi-channel delivery hub.',
        type: 'error',
      });
    }
  }, [document, showToast]);

  const procureStamp = useCallback(async (stateName: string, dutyAmount: number): Promise<boolean> => {
    try {
      const firstParty = document.parties[0] || document.firstParty;
      const secondParty = document.parties[1] || document.secondParty;

      const res = await fetch('/api/estamp/procure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: stateName,
          stampDutyAmount: dutyAmount,
          firstPartyName: firstParty.name,
          secondPartyName: secondParty.name,
          docTitle: document.title,
        }),
      });

      const data = await res.json();
      if (data.success && data.estamp) {
        const now = new Date().toISOString();
        setDocument((prev) => ({
          ...prev,
          state: stateName,
          stampDutyAmount: dutyAmount,
          status: prev.status === 'DRAFT' ? 'STAMPED' : prev.status,
          estamp: data.estamp,
          auditTrail: [
            ...prev.auditTrail,
            {
              id: generateUUID(),
              timestamp: now,
              action: 'E_STAMP_CERTIFICATE_AFFIXED',
              actor: 'SHCIL State Treasury Gateway',
              ip: '10.24.112.5 (Govt Gateway)',
              details: `e-Stamp Certificate ${data.estamp.certNumber} (GRN: ${data.estamp.grnNumber}) attached as Page 1 for ${stateName}.`,
            },
          ],
        }));

        setActiveA4Page(1);
        showToast({
          title: 'e-Stamp Paper Issued! 📜',
          description: `Attached Certificate ${data.estamp.certNumber} as Page 1.`,
          type: 'success',
        });
        return true;
      }
      return false;
    } catch {
      showToast({
        title: 'Procurement Rail Error',
        description: 'Could not connect to Treasury CRA Gateway.',
        type: 'error',
      });
      return false;
    }
  }, [document.firstParty, document.parties, document.secondParty, document.title, showToast]);

  const affixSign = useCallback((partyId: string, details: SignDetails) => {
    const now = new Date().toISOString();

    setDocument((prev) => {
      const updatedParties = prev.parties.map((p) => {
        if (p.id === partyId || p.role === partyId) {
          return {
            ...p,
            isSigned: true,
            signedAt: now,
            signDetails: details,
          };
        }
        return p;
      });

      const allSigned = updatedParties.every((p) => p.isSigned);
      const someSigned = updatedParties.some((p) => p.isSigned);

      const targetParty = updatedParties.find((p) => p.id === partyId || p.role === partyId);

      const newDoc: LegalDocument = {
        ...prev,
        parties: updatedParties,
        firstParty: updatedParties[0] || prev.firstParty,
        secondParty: updatedParties[1] || prev.secondParty,
        status: allSigned ? 'COMPLETED' : someSigned ? 'PARTIALLY_SIGNED' : prev.status,
        auditTrail: [
          ...prev.auditTrail,
          {
            id: generateUUID(),
            timestamp: now,
            action: `AADHAAR_ESIGN_AFFIXED_${targetParty?.role || 'SIGNER'}`,
            actor: targetParty?.name || 'Signer',
            ip: details.ipAddress,
            details: `Aadhaar eSign verified via C-DAC CA (Cert: ${details.certSerial}).`,
            hash: details.hash,
          },
        ],
      };

      if (allSigned) {
        setTimeout(() => triggerDeliveryWebhook(newDoc), 300);
      }

      return newDoc;
    });

    setActiveA4Page(2);
  }, [triggerDeliveryWebhook]);

  const handleSetSigningParty = useCallback((party: Party | null) => {
    if (party && !document.estamp) {
      showToast({
        title: 'State e-Stamp Required First 📜',
        description: `Under Indian Stamp Act, State e-Stamp (₹${document.stampDutyAmount || 500}) must be procured before digital signatures.`,
        type: 'error',
      });
      setIsStampingModalOpen(true);
      return;
    }
    setSigningParty(party);
  }, [document.estamp, document.stampDutyAmount, showToast]);

  const fastSignBoth = useCallback(async () => {
    if (!document.estamp) {
      showToast({
        title: 'State e-Stamp Required First 📜',
        description: `Please procure the State e-Stamp Certificate (₹${document.stampDutyAmount || 500}) before affixing digital signatures.`,
        type: 'error',
      });
      setIsStampingModalOpen(true);
      return;
    }

    const now = new Date().toISOString();
    showToast({
      title: 'Fast-Signing All Parties...',
      description: `Affixing C-DAC Aadhaar eSign certificates for all ${document.parties.length} signers.`,
      type: 'info',
    });

    const updatedParties = document.parties.map((p, idx) => {
      const sign: SignDetails = {
        certSerial: `ESP-IN-CCA-${Math.floor(10000000 + Math.random() * 90000000)}`,
        caName: 'C-DAC Licensed CA (UIDAI ESP)',
        hash: generatePseudoSHA256(`PARTY-${idx + 1}-${p.name}-${now}`),
        ipAddress: `103.21.124.${90 + idx}`,
        authMode: 'AADHAAR_OTP',
        timestamp: now,
        signerAadhaarLast4: p.aadhaar.slice(-4) || '5678',
        signerName: p.name,
      };

      return {
        ...p,
        isSigned: true,
        signedAt: now,
        signDetails: sign,
      };
    });

    const updatedDoc: LegalDocument = {
      ...document,
      parties: updatedParties,
      firstParty: updatedParties[0] || document.firstParty,
      secondParty: updatedParties[1] || document.secondParty,
      status: 'COMPLETED',
      auditTrail: [
        ...document.auditTrail,
        {
          id: generateUUID(),
          timestamp: now,
          action: 'ALL_PARTIES_FAST_ESIGNED',
          actor: 'UIDAI Sandbox Simulator',
          ip: '103.21.124.89',
          details: `All ${updatedParties.length} parties executed via Aadhaar OTP eSign.`,
        },
      ],
    };

    setDocument(updatedDoc);
    setActiveA4Page(2);
    await triggerDeliveryWebhook(updatedDoc);
  }, [document, showToast, triggerDeliveryWebhook]);

  const downloadSealedPdf = useCallback(async () => {
    setIsGeneratingPdf(true);
    showToast({
      title: 'Generating High-Res PDF Bundle... 📄',
      description: 'Packaging e-Stamp certificate, agreement terms, and audit certificate.',
      type: 'info',
    });

    try {
      await generateAndDownloadPdf(document);
      showToast({
        title: 'PDF Downloaded! 📥',
        description: 'Tamper-proof legally executed PDF saved to downloads.',
        type: 'success',
      });
    } catch {
      showToast({
        title: 'PDF Render Failed',
        description: 'Could not export canvas to PDF.',
        type: 'error',
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  }, [document, showToast]);

  const resetDocument = useCallback(() => {
    const freshDoc = createInitialDocument('RENTAL_AGREEMENT', true);
    setDocument(freshDoc);
    setActiveStep(1);
    setActiveA4Page(1);
    showToast({
      title: 'Session Reset',
      description: 'Initialized new clean agreement draft.',
      type: 'info',
    });
  }, [showToast]);

  return (
    <DocumentContext.Provider
      value={{
        document,
        mainView,
        setMainView,
        activeStep,
        setActiveStep,
        activeA4Page,
        setActiveA4Page,
        a4Zoom,
        setA4Zoom,
        retailPrice,
        setRetailPrice,
        isStampingModalOpen,
        setIsStampingModalOpen,
        signingParty,
        setSigningParty: handleSetSigningParty,
        isDeliveryDrawerOpen,
        setIsDeliveryDrawerOpen,
        isGeneratingPdf,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isVerifyModalOpen,
        setIsVerifyModalOpen,
        isCelebrationModalOpen,
        setIsCelebrationModalOpen,
        userProfile,
        loginSimulated,
        logoutSimulated,
        updateDocument,
        loadPreset,
        addParty,
        removeParty,
        updateParty,
        updateTerms,
        addUploadedSide,
        removeUploadedSide,
        procureStamp,
        affixSign,
        fastSignBoth,
        triggerDeliveryWebhook,
        downloadSealedPdf,
        formulateDocumentWithAI,
        resetDocument,
        startDrafting,
      }}
    >
      {children}
    </DocumentContext.Provider>
  );
}

export function useDocument() {
  const context = useContext(DocumentContext);
  if (!context) {
    throw new Error('useDocument must be used within a DocumentProvider');
  }
  return context;
}
