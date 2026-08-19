export type DocumentType = 'RENTAL_AGREEMENT' | 'COMMERCIAL_LEASE' | 'NDA' | 'AFFIDAVIT' | 'CUSTOM_DOCUMENT';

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

  // Residential Rental & Commercial Lease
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

  // For NDA
  confidentialityPeriodYears?: number;
  governingLaw?: string;
  protectedMaterials?: string;
  nonSolicitMonths?: number;

  // For Affidavit
  deponentAge?: number;
  declarationText?: string;

  // For Custom Document & Uploaded Sides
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
