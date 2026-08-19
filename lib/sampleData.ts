import { LegalDocument, DocumentType, Party } from '@/types';
import { generateUUID } from './utils';

export const INDIAN_STATES = [
  { code: 'MH', name: 'Maharashtra', stampDuty: 500, emblemText: 'Government of Maharashtra', grnPrefix: 'MH-NSK' },
  { code: 'DL', name: 'National Capital Territory of Delhi', stampDuty: 100, emblemText: 'Government of NCT of Delhi', grnPrefix: 'DL-NDL' },
  { code: 'KA', name: 'Karnataka', stampDuty: 100, emblemText: 'Government of Karnataka', grnPrefix: 'KA-BLR' },
  { code: 'TN', name: 'Tamil Nadu', stampDuty: 100, emblemText: 'Government of Tamil Nadu', grnPrefix: 'TN-CHE' },
  { code: 'UP', name: 'Uttar Pradesh', stampDuty: 100, emblemText: 'Government of Uttar Pradesh', grnPrefix: 'UP-LKO' },
  { code: 'TS', name: 'Telangana', stampDuty: 100, emblemText: 'Government of Telangana', grnPrefix: 'TS-HYD' },
];

export const DEFAULT_PARTY_1: Party = {
  id: 'party-1',
  role: 'FIRST_PARTY',
  label: 'Licensor / Landlord',
  name: 'Dr. Ramesh Chandra Sharma',
  phone: '+91 98450 12345',
  email: 'ramesh.sharma@example.com',
  aadhaar: '548912345678',
  pan: 'ABCPS1234F',
  address: 'Flat 402, Oakwood Heights, Bandra West, Mumbai - 400050',
  isSigned: false,
};

export const DEFAULT_PARTY_2: Party = {
  id: 'party-2',
  role: 'SECOND_PARTY',
  label: 'Licensee / Tenant',
  name: 'Priyanka Ananya Verma',
  phone: '+91 97110 98765',
  email: 'priyanka.verma@example.com',
  aadhaar: '891234567890',
  pan: 'XYZPV9876K',
  address: 'House #12, Sector 14, Powai, Mumbai - 400076',
  isSigned: false,
};

export const DOCUMENT_PRESETS: Record<DocumentType, Partial<LegalDocument>> = {
  RENTAL_AGREEMENT: {
    type: 'RENTAL_AGREEMENT',
    title: 'Residential Rental & Lease Agreement',
    state: 'Maharashtra',
    stampDutyAmount: 500,
    parties: [
      { ...DEFAULT_PARTY_1 },
      { ...DEFAULT_PARTY_2 },
    ],
    firstParty: { ...DEFAULT_PARTY_1 },
    secondParty: { ...DEFAULT_PARTY_2 },
    terms: {
      rentAmount: 38000,
      securityDeposit: 150000,
      durationMonths: 11,
      commencementDate: '2026-09-01',
      noticePeriodDays: 30,
      lockInMonths: 6,
      propertyAddress: 'Flat 402, 4th Floor, Oakwood Heights, Linking Road, Bandra West, Mumbai, Maharashtra 400050 (approx. 1150 sq.ft, 2BHK furnished)',
      purpose: 'Strictly Residential Dwelling',
      customClauses: [
        'Tenant shall pay society maintenance dues directly to the RWA by the 5th of each month.',
        'Professional painting & sanitization deduction equivalent to 1 month rent upon final handover.',
        'No structural alterations, commercial usage, or unauthorized subletting.',
      ],
    },
  },
  COMMERCIAL_LEASE: {
    type: 'COMMERCIAL_LEASE',
    title: 'Commercial Office Space Lease Agreement',
    state: 'Karnataka',
    stampDutyAmount: 500,
    parties: [
      {
        id: 'party-1',
        role: 'FIRST_PARTY',
        label: 'Lessor / Property Owner',
        name: 'Prestige Commercial Estates LLP (Rep. by Rajesh Menon, Director)',
        phone: '+91 98450 99887',
        email: 'rajesh.menon@prestigeestates.in',
        aadhaar: '778945612301',
        pan: 'AABCP9911K',
        address: 'Level 8, Prestige Tech Park, Outer Ring Road, Marathahalli, Bengaluru - 560103',
        isSigned: false,
      },
      {
        id: 'party-2',
        role: 'SECOND_PARTY',
        label: 'Lessee / Corporate Tenant',
        name: 'Nexus Cloud Platforms Pvt Ltd (Rep. by Siddharth Sen, CTO)',
        phone: '+91 99001 22334',
        email: 'siddharth@nexuscloud.io',
        aadhaar: '665544332211',
        pan: 'AABCN7766M',
        address: 'Suite 401, Cyber Towers, Indiranagar 100ft Road, Bengaluru - 560038',
        isSigned: false,
      },
    ],
    firstParty: {
      id: 'party-1',
      role: 'FIRST_PARTY',
      label: 'Lessor / Property Owner',
      name: 'Prestige Commercial Estates LLP (Rep. by Rajesh Menon, Director)',
      phone: '+91 98450 99887',
      email: 'rajesh.menon@prestigeestates.in',
      aadhaar: '778945612301',
      pan: 'AABCP9911K',
      address: 'Level 8, Prestige Tech Park, Outer Ring Road, Marathahalli, Bengaluru - 560103',
      isSigned: false,
    },
    secondParty: {
      id: 'party-2',
      role: 'SECOND_PARTY',
      label: 'Lessee / Corporate Tenant',
      name: 'Nexus Cloud Platforms Pvt Ltd (Rep. by Siddharth Sen, CTO)',
      phone: '+91 99001 22334',
      email: 'siddharth@nexuscloud.io',
      aadhaar: '665544332211',
      pan: 'AABCN7766M',
      address: 'Suite 401, Cyber Towers, Indiranagar 100ft Road, Bengaluru - 560038',
      isSigned: false,
    },
    terms: {
      rentAmount: 185000,
      securityDeposit: 1100000,
      durationMonths: 36,
      commencementDate: '2026-10-01',
      noticePeriodDays: 90,
      lockInMonths: 12,
      propertyAddress: 'Unit 302, 3rd Floor, Prestige Tech Park IV, Outer Ring Road, Bengaluru - 560103 (Carpet Area: 3,200 sq.ft with 24 dedicated parking bays)',
      purpose: 'Commercial Software Development & IT Operations',
      customClauses: [
        '5% annual escalation on monthly rent payable after completion of each 12-month lease tenure.',
        'Lessee is authorized to install standard IT network infrastructure, server racks, and security access controls.',
        'Uninterrupted 100% DG power backup and central HVAC included in monthly maintenance.',
      ],
    },
  },
  NDA: {
    type: 'NDA',
    title: 'Founder & Investor Mutual Non-Disclosure Agreement',
    state: 'National Capital Territory of Delhi',
    stampDutyAmount: 100,
    parties: [
      {
        id: 'party-1',
        role: 'FIRST_PARTY',
        label: 'Disclosing Party (VentureCore AI Pvt Ltd)',
        name: 'Vikramaditya Singhania (Founder & CEO)',
        phone: '+91 98100 45678',
        email: 'vikram@venturecore.ai',
        aadhaar: '672345890123',
        pan: 'AABCT9988H',
        address: 'Plot 44, Okhla Industrial Area Phase III, New Delhi - 110020',
        isSigned: false,
      },
      {
        id: 'party-2',
        role: 'SECOND_PARTY',
        label: 'Receiving Party (Nexus Capital Partners)',
        name: 'Aditi Sundaram (Managing Partner)',
        phone: '+91 99200 87654',
        email: 'aditi@nexuscap.in',
        aadhaar: '345678901234',
        pan: 'AALPN5544J',
        address: 'Cyber Hub Building 9B, DLF Phase 2, Gurugram, Haryana - 122002',
        isSigned: false,
      },
    ],
    firstParty: {
      id: 'party-1',
      role: 'FIRST_PARTY',
      label: 'Disclosing Party (VentureCore AI Pvt Ltd)',
      name: 'Vikramaditya Singhania (Founder & CEO)',
      phone: '+91 98100 45678',
      email: 'vikram@venturecore.ai',
      aadhaar: '672345890123',
      pan: 'AABCT9988H',
      address: 'Plot 44, Okhla Industrial Area Phase III, New Delhi - 110020',
      isSigned: false,
    },
    secondParty: {
      id: 'party-2',
      role: 'SECOND_PARTY',
      label: 'Receiving Party (Nexus Capital Partners)',
      name: 'Aditi Sundaram (Managing Partner)',
      phone: '+91 99200 87654',
      email: 'aditi@nexuscap.in',
      aadhaar: '345678901234',
      pan: 'AALPN5544J',
      address: 'Cyber Hub Building 9B, DLF Phase 2, Gurugram, Haryana - 122002',
      isSigned: false,
    },
    terms: {
      confidentialityPeriodYears: 3,
      governingLaw: 'Courts of New Delhi, India',
      purpose: 'Strategic Series A Investment evaluation & Legal AI proprietary model licensing',
      customClauses: [
        'Proprietary ML weights, algorithmic architectures, and client training databases constitute strictly protected trade secrets.',
        'Non-solicitation of senior research scientists and key engineering staff for a minimum duration of 24 months.',
      ],
    },
  },
  AFFIDAVIT: {
    type: 'AFFIDAVIT',
    title: 'General Sworn Legal Affidavit & Verification',
    state: 'Maharashtra',
    stampDutyAmount: 500,
    parties: [
      {
        id: 'party-1',
        role: 'FIRST_PARTY',
        label: 'Deponent / Affirmant',
        name: 'Siddharth Arvind Kulkarni',
        phone: '+91 98220 11223',
        email: 'siddharth.kulkarni@example.com',
        aadhaar: '789012345678',
        pan: 'ABCDE1234G',
        address: 'B-604, Prathamesh Towers, Shivaji Park, Dadar West, Mumbai - 400028',
        isSigned: false,
      },
      {
        id: 'party-2',
        role: 'SECOND_PARTY',
        label: 'Competent Authority / Sub-Registrar',
        name: 'The Competent Legal Authority & Executive Magistrate',
        phone: '+91 22 24567890',
        email: 'subregistrar.mumbai@maharashtra.gov.in',
        aadhaar: '000000000000',
        address: 'Old Secretariat Annexe, Fort, Mumbai - 400001',
        isSigned: false,
      },
    ],
    firstParty: {
      id: 'party-1',
      role: 'FIRST_PARTY',
      label: 'Deponent / Affirmant',
      name: 'Siddharth Arvind Kulkarni',
      phone: '+91 98220 11223',
      email: 'siddharth.kulkarni@example.com',
      aadhaar: '789012345678',
      pan: 'ABCDE1234G',
      address: 'B-604, Prathamesh Towers, Shivaji Park, Dadar West, Mumbai - 400028',
      isSigned: false,
    },
    secondParty: {
      id: 'party-2',
      role: 'SECOND_PARTY',
      label: 'Competent Authority / Sub-Registrar',
      name: 'The Competent Legal Authority & Executive Magistrate',
      phone: '+91 22 24567890',
      email: 'subregistrar.mumbai@maharashtra.gov.in',
      aadhaar: '000000000000',
      address: 'Old Secretariat Annexe, Fort, Mumbai - 400001',
      isSigned: false,
    },
    terms: {
      deponentAge: 38,
      declarationText: 'I, the Deponent above named, do hereby solemnly affirm and state on oath that the particulars, residential identity records, and financial statements declared herein are genuine, verified from original documents, and true to the best of my knowledge.',
      customClauses: [
        'Solemnly affirmed at Mumbai under the provisions of the Indian Oaths Act, 1969.',
      ],
    },
  },
  CUSTOM_DOCUMENT: {
    type: 'CUSTOM_DOCUMENT',
    title: 'Custom Legal Agreement & Covenant Deed',
    state: 'Maharashtra',
    stampDutyAmount: 100,
    parties: [
      {
        id: 'party-1',
        role: 'FIRST_PARTY',
        label: 'First Party (Author/Grantor)',
        name: 'Aniruddh Sen Sharma',
        phone: '+91 98200 55443',
        email: 'aniruddh@example.com',
        aadhaar: '458912345678',
        pan: 'ABCPP4433K',
        address: '102, Silver Arch Apartments, Juhu, Mumbai - 400049',
        isSigned: false,
      },
      {
        id: 'party-2',
        role: 'SECOND_PARTY',
        label: 'Second Party (Grantee/Partner)',
        name: 'Kavita Sundaram Iyer',
        phone: '+91 98110 66778',
        email: 'kavita@example.com',
        aadhaar: '891234567890',
        pan: 'XYZPK8877L',
        address: 'Flat 5B, Skyline Residency, Worli, Mumbai - 400018',
        isSigned: false,
      },
    ],
    firstParty: {
      id: 'party-1',
      role: 'FIRST_PARTY',
      label: 'First Party (Author/Grantor)',
      name: 'Aniruddh Sen Sharma',
      phone: '+91 98200 55443',
      email: 'aniruddh@example.com',
      aadhaar: '458912345678',
      pan: 'ABCPP4433K',
      address: '102, Silver Arch Apartments, Juhu, Mumbai - 400049',
      isSigned: false,
    },
    secondParty: {
      id: 'party-2',
      role: 'SECOND_PARTY',
      label: 'Second Party (Grantee/Partner)',
      name: 'Kavita Sundaram Iyer',
      phone: '+91 98110 66778',
      email: 'kavita@example.com',
      aadhaar: '891234567890',
      pan: 'XYZPK8877L',
      address: 'Flat 5B, Skyline Residency, Worli, Mumbai - 400018',
      isSigned: false,
    },
    terms: {
      isCustomContent: true,
      customTitle: 'CUSTOM CONTRACTUAL DEED & UNDERTAKING',
      customPreamble: 'THIS INDENTURE AND LEGAL UNDERTAKING is made and entered into on this day between the undersigned authenticated parties:',
      customDocumentBody: `1. RECITAL OF OBJECTIVE & PURPOSE
The First Party and Second Party hereby agree to enter into this bespoke contractual engagement for mutual collaboration, provision of professional services, and defined deliverables.

2. OBLIGATIONS & PERFORMANCE BENCHMARKS
Each party covenants to perform their respective obligations with the highest standard of professional integrity, adhering to all statutory provisions, timelines, and confidentiality restrictions.

3. CONSIDERATION & SETTLEMENT TERMS
All commercial payments, reimbursements, and consideration amounts shall be settled strictly via authorized electronic banking channels within 15 days of verified invoice generation.

4. DISPUTE RESOLUTION & ARBITRATION
Any controversy, claim, or breach arising under or relating to this document shall be settled by binding arbitration in accordance with the Arbitration and Conciliation Act, 1996.`,
      customClauses: [
        'Both parties warrant that they possess lawful authority to execute this instrument via digital cryptographic authentication.',
      ],
    },
  },
};

export function createInitialDocument(type: DocumentType = 'RENTAL_AGREEMENT', isClientReset: boolean = false): LegalDocument {
  const preset = (DOCUMENT_PRESETS as any)[type] || DOCUMENT_PRESETS.RENTAL_AGREEMENT;
  const initialTimestamp = '2026-08-19T06:00:00.000Z';
  const now = isClientReset ? new Date().toISOString() : initialTimestamp;

  const partiesList: Party[] = preset.parties && preset.parties.length > 0
    ? preset.parties.map((p: any) => ({ ...p }))
    : [
        { ...DEFAULT_PARTY_1 },
        { ...DEFAULT_PARTY_2 },
      ];

  const docId = isClientReset 
    ? `DOC-${generateUUID().slice(0, 8).toUpperCase()}`
    : 'DOC-25A97736';

  return {
    id: docId,
    title: preset.title || 'Legal Agreement',
    type: (preset.type as DocumentType) || 'RENTAL_AGREEMENT',
    status: 'DRAFT',
    createdAt: now,
    updatedAt: now,
    state: preset.state || 'Maharashtra',
    stampDutyAmount: preset.stampDutyAmount || 500,
    parties: partiesList,
    firstParty: { ...(partiesList[0] || DEFAULT_PARTY_1) },
    secondParty: { ...(partiesList[1] || DEFAULT_PARTY_2) },
    terms: { ...(preset.terms as any) },
    auditTrail: [
      {
        id: isClientReset ? generateUUID() : 'audit-init-01',
        timestamp: now,
        action: 'DOCUMENT_DRAFT_CREATED',
        actor: partiesList[0]?.name || 'Initiator',
        ip: '103.21.124.89 (Airtel Broadband, Mumbai)',
        details: `Initial legal draft generated using ${preset.title} dynamic template engine.`,
      },
    ],
    webhookLogs: [],
    deliveryStatus: {
      whatsapp: { dispatched: false, status: 'pending' },
      email: { dispatched: false, status: 'pending' },
    },
  };
}
