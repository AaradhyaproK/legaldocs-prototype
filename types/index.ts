export type DocumentType = 
  // Real Estate & Property
  | 'RENTAL_AGREEMENT' 
  | 'COMMERCIAL_LEASE' 
  | 'LEAVE_AND_LICENSE'
  | 'SALE_AGREEMENT'
  // Startups & Corporate
  | 'NDA' 
  | 'FOUNDERS_AGREEMENT'
  | 'PARTNERSHIP_DEED'
  | 'MOU'
  | 'VENDOR_AGREEMENT'
  // HR & Employment
  | 'EMPLOYMENT_CONTRACT'
  | 'CONSULTANCY_AGREEMENT'
  // Banking & Finance
  | 'LOAN_AGREEMENT'
  // Powers & Statutory Declarations
  | 'POWER_OF_ATTORNEY'
  | 'AFFIDAVIT' 
  | 'INDEMNITY_BOND'
  // Bespoke & Upload
  | 'CUSTOM_DOCUMENT';

export type DocumentStatus = 
  | 'DRAFT' 
  | 'STAMP_PENDING' 
  | 'STAMPED' 
  | 'PENDING_SIGNATURES' 
  | 'PARTIALLY_SIGNED' 
  | 'COMPLETED';

export type PartyRole = 'FIRST_PARTY' | 'SECOND_PARTY' | 'THIRD_PARTY' | 'WITNESS' | 'GUARANTOR' | 'CO_SIGNER';

export interface SignDetails {
  certSerial: string;
  caName: string;
  hash: string;
  ipAddress: string;
  authMode: 'AADHAAR_OTP';
  timestamp: string;
  signerAadhaarLast4: string;
  signerName: string;
}

export interface Party {
  id: string;
  role: PartyRole;
  label: string; // e.g. "Landlord", "Tenant", "Guarantor", "Witness 1", "Authorized Signatory"
  name: string;
  phone: string;
  email: string;
  aadhaar: string; // 12-digit string
  pan?: string;
  address: string;
  isSigned: boolean;
  signedAt?: string;
  signDetails?: SignDetails;
}

export interface EStampCertificate {
  certNumber: string; // e.g. "IN-MH109832749812A"
  grnNumber: string; // e.g. "GRN-8923419082"
  state: string; // e.g. "Maharashtra", "Delhi", "Karnataka"
  stampDuty: number; // 100 or 500
  stampDutyWords: string;
  issuedAt: string;
  description: string;
  accountRef: string;
  firstPartyName: string;
  secondPartyName: string;
  considerationAmount: string;
  qrData: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  ip: string;
  details: string;
  hash?: string;
}

export interface WebhookLog {
  id: string;
  timestamp: string;
  url: string;
  event: string;
  status: number;
  payload: Record<string, unknown>;
  response: Record<string, unknown>;
  latencyMs: number;
}

export interface DeliveryStatus {
  whatsapp: {
    dispatched: boolean;
    timestamp?: string;
    messageId?: string;
    phone?: string;
    status: 'pending' | 'delivered' | 'read';
  };
  email: {
    dispatched: boolean;
    timestamp?: string;
    messageId?: string;
    email?: string;
    status: 'pending' | 'delivered' | 'opened';
  };
}

export interface UploadedDocumentSide {
  id: string;
  sideLabel: string; // e.g. "Side 1 (Front Page)", "Side 2 (Back Page)", "Annexure / Schedule"
  fileName: string;
  fileType: string; // image/jpeg, image/png, application/pdf, text/plain
  fileDataUrl?: string;
  fileSizeFormatted?: string;
  extractedText?: string;
  uploadedAt: string;
}

export interface UploadedPdfMetadata {
  fileName: string;
  fileSizeFormatted: string;
  fileDataUrl?: string;
  extractedText?: string;
  pageCount?: number;
  uploadedAt: string;
}

export interface DocumentTerms {
  // Input Choice
  inputMode?: 'STRUCTURED_FORM' | 'UPLOAD_RAW_PDF';
  uploadedPdfFile?: UploadedPdfMetadata;

  // Residential Rental, Leave & License & Commercial Lease
  rentAmount?: number;
  securityDeposit?: number;
  durationMonths?: number;
  commencementDate?: string;
  noticePeriodDays?: number;
  purpose?: string;
  lockInMonths?: number;
  propertyAddress?: string;
  furnishingStatus?: 'Fully Furnished' | 'Semi Furnished' | 'Unfurnished' | 'Bare Shell';
  customClauses?: string[];

  // Commercial Specific
  escalationPercent?: number;
  carpetAreaSqFt?: number;
  parkingBays?: number;
  maintenanceMonthly?: number;

  // Real Estate Property Sale Agreement
  totalSaleConsideration?: number;
  tokenAdvanceAmount?: number;
  possessionTargetDate?: string;
  surveyPlotNumber?: string;

  // For NDA & IP
  confidentialityPeriodYears?: number;
  governingLaw?: string;
  protectedMaterials?: string;
  nonSolicitMonths?: number;

  // For Founders Agreement & Partnership
  equitySplitRatio?: string;
  vestingPeriodMonths?: number;
  cliffMonths?: number;
  capitalContribution?: number;
  profitSharingRatio?: string;
  firmName?: string;

  // For Employment & Consultancy
  annualCtcOrRetainer?: number;
  monthlySalary?: number;
  designation?: string;
  probationMonths?: number;
  deliverablesScope?: string;
  paymentCycle?: 'Monthly Retainer' | 'Milestone Invoices' | 'Bi-Weekly';

  // For Loan Agreement & Promissory Note
  loanPrincipal?: number;
  interestRateAnnual?: number;
  repaymentTenureMonths?: number;
  emiAmount?: number;
  disbursementDate?: string;
  repaymentMode?: 'Equal Monthly EMIs' | 'Bullet Repayment' | 'Quarterly Tranches';

  // For Power of Attorney & Indemnity
  attorneyPowers?: string;
  scopeOfAuthority?: 'General All-Inclusive Powers' | 'Special Property / Litigation Only';
  indemnityScope?: string;
  maximumLiabilityCap?: number;

  // For Affidavit
  deponentAge?: number;
  declarationText?: string;

  // For Custom Document & Uploaded Sides & AI Formulation
  documentLanguage?: 'en' | 'mr' | 'hi';
  aiFormulated?: boolean;
  recitals?: string[];
  closingText?: string;
  isCustomContent?: boolean;
  customDocumentBody?: string;
  customTitle?: string;
  customPreamble?: string;
  customMode?: 'WRITE_TEXT' | 'UPLOAD_SIDES';
  uploadedSides?: UploadedDocumentSide[];
}

export interface LegalDocument {
  id: string;
  title: string;
  type: DocumentType;
  status: DocumentStatus;
  createdAt: string;
  updatedAt: string;
  state: string;
  stampDutyAmount: number;
  parties: Party[];
  // Legacy aliases for backward compatibility
  firstParty: Party;
  secondParty: Party;
  terms: DocumentTerms;
  estamp?: EStampCertificate;
  auditTrail: AuditLogEntry[];
  webhookLogs: WebhookLog[];
  deliveryStatus: DeliveryStatus;
  sealedDocumentHash?: string;
}

export interface UnitEconomics {
  stampDutyPassThrough: number;
  estampApiRailFee: number;
  aadhaarEsignFeePerSigner: number; // ₹20 per signer
  signersCount: number;
  whatsappSmsApiFee: number;
  cloudStorageAuditFee: number;
  paymentGatewayPercent: number; // 2%
  totalPlatformCogs: number;
  retailPrice: number;
  grossMarginAmount: number;
  grossMarginPercent: number;
}
