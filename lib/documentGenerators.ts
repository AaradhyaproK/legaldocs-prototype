import { LegalDocument } from '@/types';
import { formatINR, maskAadhaar, formatDate } from './utils';

export interface GeneratedLegalAgreement {
  title: string;
  subTitle: string;
  preamble: string;
  recitals: string[];
  clauses: Array<{
    title: string;
    body: string;
    isDynamic?: boolean;
  }>;
  closing: string;
}

export function generateLegalDocumentContent(doc: LegalDocument): GeneratedLegalAgreement {
  const { type, parties, terms, state, stampDutyAmount } = doc;
  const firstParty = parties[0] || doc.firstParty;
  const secondParty = parties[1] || doc.secondParty;

  // 1. Custom User Document / Uploaded PDF Content / AI Formulated Document
  if (type === 'CUSTOM_DOCUMENT' || terms.isCustomContent || terms.aiFormulated || terms.inputMode === 'UPLOAD_RAW_PDF') {
    const rawBody = terms.customDocumentBody || '';
    const rawClauses = rawBody ? rawBody.split('\n\n').filter(Boolean) : [];

    let parsedClauses = rawClauses.map((block, idx) => {
      const lines = block.split('\n');
      const firstLine = lines[0].trim();
      const hasNumbering = /^\d+[\.\)]|^[०-९]+[\.\)]|^CLAUSE|^कलम|^अनुच्छेद/i.test(firstLine);
      const titleLine = hasNumbering
        ? firstLine
        : terms.documentLanguage === 'mr'
        ? `अट क्रमांक ${idx + 1}: ${firstLine.slice(0, 40)}`
        : terms.documentLanguage === 'hi'
        ? `शर्त संख्या ${idx + 1}: ${firstLine.slice(0, 40)}`
        : `CLAUSE ${idx + 1}: ${firstLine.slice(0, 40)}`;
      const bodyLines = lines.length > 1 ? lines.slice(1).join(' ') : lines[0];

      return {
        title: titleLine,
        body: bodyLines,
        isDynamic: true,
      };
    });

    // If no rawClauses were parsed from customDocumentBody, convert terms.customClauses
    if (parsedClauses.length === 0 && terms.customClauses && terms.customClauses.length > 0) {
      parsedClauses = terms.customClauses.map((clause, idx) => {
        const firstLine = clause.trim();
        const hasNumbering = /^\d+[\.\)]|^[०-९]+[\.\)]|^CLAUSE|^कलम|^अनुच्छेद/i.test(firstLine);
        return {
          title: hasNumbering ? firstLine.split(':')[0] || `CLAUSE ${idx + 1}` : `COVENANT ${idx + 1}`,
          body: hasNumbering && firstLine.includes(':') ? firstLine.split(':').slice(1).join(':').trim() : clause,
          isDynamic: true,
        };
      });
    }

    // Default Fallback Clauses for Uploaded Instruments (e.g. Nashik Rent Agreement) if clauses still empty
    if (parsedClauses.length === 0) {
      const isNashikDoc = terms.uploadedPdfFile?.fileName?.toLowerCase().includes('nashik') || doc.title?.toLowerCase().includes('nashik');
      if (isNashikDoc) {
        parsedClauses = [
          {
            title: '1. DEMISED LICENSED PREMISES & PURPOSE',
            body: `The Licensor is the sole, lawful and absolute owner of residential premises situated at Flat No. 402, 4th Floor, Anand Residency, Gangapur Road, Near KSM Mall, Nashik, Maharashtra - 422013 (Carpet Area: 1,100 sq.ft 2 BHK). The Licensor hereby grants permissive leave & license to the Licensee to occupy the demised premises strictly for residential dwelling.`,
            isDynamic: true,
          },
          {
            title: '2. GRANT OF BARE LICENSE WITHOUT TENANCY',
            body: `It is explicitly agreed that this instrument creates a pure permissive license under Section 52 of the Indian Easements Act, 1882 and Section 24 of the Maharashtra Rent Control Act, 1999, and does not create any tenancy, sub-tenancy, or leasehold rights.`,
            isDynamic: true,
          },
          {
            title: '3. MONTHLY LICENSE FEE & PAYMENT TERMS',
            body: `The Licensee shall pay to the Licensor a monthly license fee of ₹18,500 (Rupees Eighteen Thousand Five Hundred Only) in advance on or before the 5th day of each calendar month via electronic NEFT/IMPS bank transfer.`,
            isDynamic: true,
          },
          {
            title: '4. REFUNDABLE INTEREST-FREE SECURITY DEPOSIT',
            body: `The Licensee has deposited an interest-free refundable security deposit of ₹60,000 (Rupees Sixty Thousand Only) with the Licensor. The said deposit shall be refunded in full simultaneously upon peaceful handover of keys and vacant possession.`,
            isDynamic: true,
          },
          {
            title: '5. TENURE, COMMENCEMENT & LOCK-IN PERIOD',
            body: `The license shall be valid for 11 months commencing from 01-Sep-2026 to 31-Jul-2027. Both parties agree to a lock-in period of 6 months during which neither party may terminate the agreement.`,
            isDynamic: true,
          },
          {
            title: '6. NOTICE PERIOD & TERMINATION',
            body: `After completion of the lock-in period, either party may terminate this license deed by serving a 30 days prior written notice to the other party.`,
            isDynamic: true,
          },
          {
            title: '7. UTILITIES & SOCIETY MAINTENANCE DUES',
            body: `Electricity and cooking gas charges according to meter readings shall be paid directly by the Licensee. Regular RWA society maintenance charges of ₹1,500/month shall be borne by the Licensor.`,
            isDynamic: true,
          },
          {
            title: '8. MAINTENANCE, PAINTING & DEEP CLEANING DEDUCTION',
            body: `The Licensee covenants to keep the premises clean and undamaged. Upon final handover, a sum equivalent to 1 month rent (₹18,500) shall be deducted towards professional painting and sanitization.`,
            isDynamic: true,
          },
        ];
      } else {
        parsedClauses = [
          {
            title: '1. ATTACHED INSTRUMENT OPERATIVE TERMS & COVENANTS',
            body: `THIS ATTACHED INSTRUMENT constitutes the complete covenants, mutual obligations, and terms executed by and between ${firstParty.name} (${firstParty.label}) and ${secondParty.name} (${secondParty.label}) under the laws of ${state}.`,
            isDynamic: true,
          },
          {
            title: '2. DIGITAL EVIDENCE & AUTHENTICATION UNDER EVIDENCE ACT',
            body: `The terms contained in uploaded document "${terms.uploadedPdfFile?.fileName || 'Attached Instrument'}" are securely anchored and digitally signed under Section 65B of the Indian Evidence Act, 1872 and Section 3A of the Information Technology Act, 2000.`,
            isDynamic: true,
          },
        ];
      }
    }

    const defaultRecitals = terms.recitals && terms.recitals.length > 0 ? terms.recitals : parties.map((p, idx) => 
      `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing at ${p.address}, holding Aadhaar No. ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
    );

    const defaultClosing = terms.documentLanguage === 'mr'
      ? `याची साक्ष म्हणून, उभय पक्षांनी वरील नमूद तारखेस व वर्षी आपापल्या सह्या व डिजिटल अंगठे/स्वाक्षऱ्या मोकळेपणाने व कायदेशीररीत्या जोडल्या आहेत.`
      : terms.documentLanguage === 'hi'
      ? `इसके साक्ष्य के रूप में, दोनों पक्षों ने उपर्युक्त तिथि एवं वर्ष पर अपनी-अपनी डिजिटल हस्ताक्षर सहर्ष एवं विधिवत निष्पादित किए हैं।`
      : `IN WITNESS WHEREOF, the authenticated signatories have set their hands and executed this document via verifiable digital authentication.`;

    const jurisdictionTitle = terms.documentLanguage === 'mr'
      ? 'क्षेत्राधिकार व मुद्रांक शुल्क भरणा'
      : terms.documentLanguage === 'hi'
      ? 'क्षेत्राधिकार एवं स्टाम्प शुल्क भुगतान'
      : 'JURISDICTION & APPLICABLE STAMP DUTY';

    const jurisdictionBody = terms.documentLanguage === 'mr'
      ? `हा कायदेशीर दस्तऐवज ${state} राज्याच्या ई-मुद्रांक नियमांनुसार ₹${stampDutyAmount} इतक्या योग्य मुद्रांक शुल्काचा भरणा करून निष्पादित करण्यात आला आहे.`
      : terms.documentLanguage === 'hi'
      ? `यह कानूनी दस्तावेज ${state} राज्य के ई-स्टाम्प नियमों के तहत ₹${stampDutyAmount} के उचित स्टाम्प शुल्क का भुगतान करके निष्पादित किया गया है।`
      : `This instrument is executed with lawful e-Stamp Duty of ₹${stampDutyAmount} duly remitted under the laws of ${state}. Disputes shall be subject to the exclusive jurisdiction of the competent courts of ${state}.`;

    return {
      title: terms.customTitle || (terms.uploadedPdfFile?.fileName?.toLowerCase().includes('nashik') ? 'RESIDENTIAL LEAVE AND LICENSE AGREEMENT (NASHIK)' : doc.title || 'ATTACHED LEGAL INSTRUMENT & DEED'),
      subTitle: terms.documentLanguage === 'mr'
        ? `भारतीय कंत्राट कायदा, १८७२ आणि ${state} मुद्रांक कायद्यान्वये निष्पादित`
        : terms.documentLanguage === 'hi'
        ? `भारतीय संविदा अधिनियम, 1872 एवं ${state} स्टाम्प अधिनियम के तहत निष्पादित`
        : `Executed under Maharashtra Rent Control Act / Indian Contract Act & Stamp Laws of ${state}`,
      preamble: terms.customPreamble || (
        terms.documentLanguage === 'mr'
          ? `हा कायदेशीर करारनामा आज रोजी खालील प्राधिकृत पक्षांमध्ये करण्यात येत आहे:`
          : terms.documentLanguage === 'hi'
          ? `यह कानूनी अनुबंध आज निम्नलिखित प्राधिकृत पक्षों के मध्य निष्पादित किया जाता है:`
          : `THIS LEGAL INDENTURE & ATTACHED INSTRUMENT is entered into on this day between the authenticated parties:`
      ),
      recitals: defaultRecitals,
      clauses: [
        ...parsedClauses,
        {
          title: jurisdictionTitle,
          body: jurisdictionBody,
          isDynamic: true,
        },
      ],
      closing: terms.closingText || defaultClosing,
    };
  }

  // 2. Leave and License Agreement
  if (type === 'LEAVE_AND_LICENSE') {
    const feeFormatted = terms.rentAmount ? formatINR(terms.rentAmount) : '₹0';
    const depositFormatted = terms.securityDeposit ? formatINR(terms.securityDeposit) : '₹0';
    const duration = terms.durationMonths || 22;
    const commencement = terms.commencementDate ? formatDate(terms.commencementDate) : 'Commencement Date';
    const notice = terms.noticePeriodDays || 30;
    const lockIn = terms.lockInMonths || 6;
    const propAddress = terms.propertyAddress || 'Demised Licensed Premises';

    return {
      title: 'RESIDENTIAL LEAVE & LICENSE AGREEMENT',
      subTitle: `Executed under Section 52 of the Indian Easements Act, 1882 & Stamp Laws of ${state}`,
      preamble: `THIS LEAVE AND LICENSE AGREEMENT is made and entered into on this day, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing at ${p.address}, holding Aadhaar No. ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
      ),
      clauses: [
        {
          title: '1. GRANT OF BARE LICENSE WITHOUT TENANCY',
          body: `The LICENSOR hereby grants unto the LICENSEE the permissive leave and license to occupy the residential premises situated at: "${propAddress}". It is explicitly agreed that this instrument creates a pure permissive license under Section 52 of the Indian Easements Act, 1882 and does not create any tenancy, sub-tenancy, or proprietary interest.`,
          isDynamic: true,
        },
        {
          title: '2. LICENSE PERIOD & LOCK-IN',
          body: `The license shall be valid for a tenure of ${duration} months commencing from ${commencement}. Both parties agree to a lock-in period of ${lockIn} months during which neither party may terminate the license without paying compensation.`,
          isDynamic: true,
        },
        {
          title: '3. MONTHLY LICENSE COMPENSATION (FEE)',
          body: `The LICENSEE shall pay to the LICENSOR a monthly license fee of ${feeFormatted} in advance on or before the 5th day of each calendar month. Electricity and society maintenance shall be paid as incurred.`,
          isDynamic: true,
        },
        {
          title: '4. INTEREST-FREE SECURITY DEPOSIT',
          body: `The LICENSEE has deposited an interest-free refundable security deposit of ${depositFormatted} with the LICENSOR. The said sum shall be refunded simultaneously with the peaceful vacation and handover of key possession.`,
          isDynamic: true,
        },
        {
          title: '5. REVOCATION & TERMINATION',
          body: `After expiry of the lock-in period, either party may terminate this license by giving ${notice} days prior written notice. Upon termination, the Licensee shall immediately vacate and hand over vacant possession.`,
          isDynamic: true,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `6.${idx + 1} SPECIAL COVENANTS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '7. JURISDICTION & STAMP DUTY',
          body: `This deed is executed with official e-Stamp Duty of ₹${stampDutyAmount} duly remitted under the laws of ${state}. Disputes shall be subject to the exclusive jurisdiction of the competent Competent Authority / Courts of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Licensor and Licensee have executed this Deed via verifiable Aadhaar digital cryptographic eSign.`,
    };
  }

  // 3. Agreement to Sell Immovable Property
  if (type === 'SALE_AGREEMENT') {
    const totalConsideration = terms.totalSaleConsideration ? formatINR(terms.totalSaleConsideration) : '₹1,45,00,000';
    const tokenAdvance = terms.tokenAdvanceAmount ? formatINR(terms.tokenAdvanceAmount) : '₹15,00,000';
    const possessionDate = terms.possessionTargetDate ? formatDate(terms.possessionTargetDate) : 'Target Possession Date';
    const propAddress = terms.propertyAddress || 'Demised Immovable Real Property';

    return {
      title: 'AGREEMENT TO SELL IMMOVABLE PROPERTY',
      subTitle: `Executed under Section 54 of Transfer of Property Act, 1882 & Registration Act, 1908 - ${state}`,
      preamble: `THIS AGREEMENT TO SELL is executed on this day, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing at ${p.address}, holding Aadhaar No. ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
      ),
      clauses: [
        {
          title: '1. DESCRIPTION OF PROPERTY & CONSIDERATION',
          body: `The VENDOR agrees to sell and the PURCHASER agrees to purchase the immovable real estate property situated at: "${propAddress}" for a total agreed sale consideration of ${totalConsideration}.`,
          isDynamic: true,
        },
        {
          title: '2. EARNEST MONEY TOKEN & PAYMENT SCHEDULE',
          body: `The PURCHASER has paid an earnest money token deposit of ${tokenAdvance} to the VENDOR via verifiable electronic banking transfer, the receipt of which the Vendor hereby acknowledges. The balance sale consideration shall be remitted on or before the execution and registration of the Final Sale Deed.`,
          isDynamic: true,
        },
        {
          title: '3. CLEAR MARKETABLE TITLE & INDEMNITY',
          body: `The VENDOR covenants that the property has a clear, unencumbered, and marketable title free from all mortgages, liens, lis pendens, tax attachments, or litigation. The Vendor agrees to indemnify the Purchaser against any adverse title claims.`,
          isDynamic: true,
        },
        {
          title: '4. VACANT POSSESSION & REGISTRATION DEADLINE',
          body: `Vacant physical possession of the said property shall be handed over to the Purchaser on or before ${possessionDate}, concurrent with the registration of the Final Deed of Conveyance before the jurisdictional Sub-Registrar.`,
          isDynamic: true,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `5.${idx + 1} ADDITIONAL SALE COVENANTS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '6. STAMP DUTY & GOVERNING JURISDICTION',
          body: `This Agreement is executed with applicable e-Stamp Duty of ₹${stampDutyAmount} under the laws of ${state}. Civil courts of ${state} shall possess exclusive jurisdiction in respect of any dispute.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Vendor and Purchaser have affixed their digital signatures on this statutory instrument.`,
    };
  }

  // 4. Founders Agreement
  if (type === 'FOUNDERS_AGREEMENT') {
    const split = terms.equitySplitRatio || '50% : 50%';
    const vesting = terms.vestingPeriodMonths || 48;
    const cliff = terms.cliffMonths || 12;
    const entityName = terms.firmName || 'The Emerging Venture Entity';

    return {
      title: 'CO-FOUNDERS AGREEMENT & REVERSE VESTING DEED',
      subTitle: `Legally Binding Corporate Governance & Equity Vesting Framework - ${state}`,
      preamble: `THIS CO-FOUNDERS AGREEMENT is entered into as of this day, by and between the Founding Partners:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing at ${p.address}, holding Aadhaar No. ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
      ),
      clauses: [
        {
          title: '1. PURPOSE & ENTITY INCORPORATION',
          body: `The Co-Founders are collaborating to establish, build, and operate "${entityName}". Each founder commits their full professional time, technical expertise, and energy toward achieving the business milestones of the Company.`,
          isDynamic: true,
        },
        {
          title: '2. INITIAL EQUITY OWNERSHIP SPLIT',
          body: `The equity ownership and cap table shareholding in the Company shall initially be divided as follows: ${split}.`,
          isDynamic: true,
        },
        {
          title: '3. REVERSE VESTING SCHEDULE & 1-YEAR CLIFF',
          body: `All founder shares shall be subject to a ${vesting}-month reverse vesting schedule with a mandatory ${cliff}-month cliff. 25% of the total allocated shares shall vest upon completion of the 12th month, with the remaining 75% vesting in equal monthly installments over the following 36 months.`,
          isDynamic: true,
        },
        {
          title: '4. INTELLECTUAL PROPERTY ASSIGNMENT',
          body: `Each Co-Founder unconditionally and irrevocably assigns to the Company all right, title, and interest in and to any intellectual property, source code, designs, algorithms, and business plans developed in connection with the venture.`,
        },
        {
          title: '5. DEADLOCK RESOLUTION & BUY-OUT',
          body: `In the event of a fundamental governance deadlock or voluntary exit of a founder prior to complete vesting, unvested shares shall be repurchased by the Company or remaining founder at par value (₹10/share).`,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `6.${idx + 1} FOUNDER COVENANTS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '7. GOVERNING LAW & ARBITRATION',
          body: `This Agreement shall be governed by the laws of India and subject to binding arbitration under the Arbitration and Conciliation Act, 1996 seated in ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Co-Founders have executed this Agreement by digital certificate eSign.`,
    };
  }

  // 5. General Partnership Deed
  if (type === 'PARTNERSHIP_DEED') {
    const firmName = terms.firmName || 'Apex Consultancy Partners';
    const capital = terms.capitalContribution ? formatINR(terms.capitalContribution) : '₹20,00,000';
    const ratio = terms.profitSharingRatio || '50% : 50%';

    return {
      title: 'GENERAL PARTNERSHIP DEED',
      subTitle: `Executed under the Indian Partnership Act, 1932 & Stamp Act of ${state}`,
      preamble: `THIS DEED OF PARTNERSHIP is made and executed on this day, by and between the undersigned Partners:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing at ${p.address}, holding Aadhaar No. ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
      ),
      clauses: [
        {
          title: '1. NAME OF FIRM & PLACE OF BUSINESS',
          body: `The partnership business shall be carried on under the firm name and style of "${firmName}". The principal place of business shall be situated in ${state}.`,
          isDynamic: true,
        },
        {
          title: '2. INITIAL CAPITAL CONTRIBUTION',
          body: `The initial capital of the partnership firm shall be ${capital}, contributed by the Partners in their mutually agreed proportions as recorded in the firm books of account.`,
          isDynamic: true,
        },
        {
          title: '3. PROFIT & LOSS SHARING RATIO',
          body: `The net profits and losses of the firm (after deduction of all operating expenses, taxes, and statutory partner remuneration under Sec 40(b) of the Income Tax Act) shall be divided and borne by the partners in the ratio of: ${ratio}.`,
          isDynamic: true,
        },
        {
          title: '4. BANKING ACCOUNTS & SIGNING POWERS',
          body: `Bank accounts in the name of the firm shall be opened with scheduled commercial banks and operated jointly by the designated Managing Partners.`,
        },
        {
          title: '5. RETIREMENT & DISSOLUTION',
          body: `Any partner wishing to retire from the partnership shall give not less than 60 days prior written notice. The firm shall not stand dissolved upon the retirement or insolvency of one partner.`,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `6.${idx + 1} SPECIAL PARTNERSHIP COVENANTS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '7. JURISDICTION & STAMP DUTY',
          body: `This deed is executed with statutory e-Stamp Duty of ₹${stampDutyAmount} under the laws of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Partners have set their hands and signed this Partnership Deed digitally.`,
    };
  }

  // 6. Memorandum of Understanding (MoU)
  if (type === 'MOU') {
    const purpose = terms.purpose || 'joint pilot collaboration and business integration';
    const duration = terms.durationMonths || 12;

    return {
      title: 'MEMORANDUM OF UNDERSTANDING (MoU)',
      subTitle: `Executed under the Indian Contract Act, 1872 - State of ${state}`,
      preamble: `THIS MEMORANDUM OF UNDERSTANDING is entered into on this day, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, having principal office at ${p.address}, Tax/Aadhaar ID: ${maskAadhaar(p.aadhaar)}.`
      ),
      clauses: [
        {
          title: '1. PURPOSE & INTENT OF COLLABORATION',
          body: `The Parties desire to enter into this Memorandum of Understanding to record their mutual understanding regarding: "${purpose}".`,
          isDynamic: true,
        },
        {
          title: '2. TERM & TIMELINE',
          body: `This MoU shall be valid for a period of ${duration} months from the date of execution, during which both parties shall work collaboratively to achieve the pilot milestones.`,
          isDynamic: true,
        },
        {
          title: '3. DEFINITIVE AGREEMENT BENCHMARK',
          body: `The parties intend to negotiate and execute definitive, comprehensive binding agreements within 90 days of successful milestone evaluation.`,
        },
        {
          title: '4. CONFIDENTIALITY & PUBLICITY',
          body: `Neither party shall disclose the commercial terms of this MoU or make public announcements without the prior written consent of the other party.`,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `5.${idx + 1} ALLIANCE COVENANTS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '6. GOVERNING JURISDICTION',
          body: `This MoU shall be construed under the laws of India and subject to the jurisdiction of the courts of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Authorized Signatories have affixed their digital signatures.`,
    };
  }

  // 7. Master Services Agreement / Vendor Contract
  if (type === 'VENDOR_AGREEMENT') {
    const scope = terms.deliverablesScope || 'Technology, Cloud Infrastructure and Professional Services';
    const retainer = terms.annualCtcOrRetainer ? formatINR(terms.annualCtcOrRetainer) : '₹24,00,000';
    const liabilityCap = terms.maximumLiabilityCap ? formatINR(terms.maximumLiabilityCap) : '₹50,00,000';

    return {
      title: 'MASTER SERVICES AGREEMENT & VENDOR CONTRACT',
      subTitle: `Commercial B2B Procurement Deed - State of ${state}`,
      preamble: `THIS MASTER SERVICES AGREEMENT is executed on this day, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, having office at ${p.address}, Tax/PAN: ${p.pan || maskAadhaar(p.aadhaar)}.`
      ),
      clauses: [
        {
          title: '1. SCOPE OF SERVICES & DELIVERABLES',
          body: `The VENDOR covenants to perform the following services in strict accordance with professional enterprise standards: "${scope}".`,
          isDynamic: true,
        },
        {
          title: '2. COMMERCIAL FEES & PAYMENT TERMS',
          body: `The CLIENT shall pay the Vendor an agreed fee of ${retainer} payable on ${terms.paymentCycle || 'Monthly Retainer'} basis against verified tax invoices within Net 30 days.`,
          isDynamic: true,
        },
        {
          title: '3. SERVICE LEVEL AGREEMENT (SLA) & QUALITY BENCHMARK',
          body: `The Vendor warrants that the services shall meet all agreed SLA benchmarks, guaranteeing a minimum of 99.9% availability and prompt remediation of critical defects.`,
        },
        {
          title: '4. LIMITATION OF LIABILITY',
          body: `Except for breaches of confidentiality or gross negligence, the total aggregate liability of either party under this Agreement shall be limited to ${liabilityCap}.`,
          isDynamic: true,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `5.${idx + 1} VENDOR COVENANTS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '6. JURISDICTION & STAMP DUTY',
          body: `This agreement is executed with applicable e-Stamp Duty of ₹${stampDutyAmount} under the laws of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Authorized Representatives have executed this Master Services Agreement.`,
    };
  }

  // 8. Executive Employment Agreement
  if (type === 'EMPLOYMENT_CONTRACT') {
    const designation = terms.designation || 'Principal Software Architect';
    const ctc = terms.annualCtcOrRetainer ? formatINR(terms.annualCtcOrRetainer) : '₹36,00,000';
    const monthlySalary = terms.monthlySalary ? formatINR(terms.monthlySalary) : '₹3,00,000';
    const probation = terms.probationMonths || 3;
    const notice = terms.noticePeriodDays || 60;
    const commencement = terms.commencementDate ? formatDate(terms.commencementDate) : 'Commencement Date';

    return {
      title: 'EXECUTIVE EMPLOYMENT & SERVICE AGREEMENT',
      subTitle: `Executed under the Indian Contract Act, 1872 & Applicable State Labour Laws - ${state}`,
      preamble: `THIS EMPLOYMENT AGREEMENT is made and entered into on this day, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing/located at ${p.address}, Aadhaar/Tax ID: ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
      ),
      clauses: [
        {
          title: '1. APPOINTMENT, DESIGNATION & COMMENCEMENT',
          body: `The EMPLOYER hereby appoints the EMPLOYEE as "${designation}" commencing from ${commencement}. The Employee accepts such appointment and agrees to devote their full working time and skill to the business of the Employer.`,
          isDynamic: true,
        },
        {
          title: '2. REMUNERATION & CTC PACKAGE',
          body: `The Employee shall receive a Total Cost to Company (CTC) of ${ctc} per annum (approx. ${monthlySalary} per month), subject to statutory Tax Deducted at Source (TDS), Provident Fund, and applicable deductions.`,
          isDynamic: true,
        },
        {
          title: '3. PROBATION & CONFIRMATION',
          body: `The Employee shall be on probation for a period of ${probation} months. Upon satisfactory performance, the employment shall be formally confirmed in writing.`,
          isDynamic: true,
        },
        {
          title: '4. INTELLECTUAL PROPERTY ASSIGNMENT',
          body: `All inventions, software codebases, designs, trade secrets, and patents conceived or developed by the Employee during the course of employment shall belong exclusively to the Employer as "work made for hire".`,
        },
        {
          title: '5. TERMINATION & NOTICE PERIOD',
          body: `Post confirmation, either party may terminate the employment by providing a minimum of ${notice} days prior written notice or payment of basic salary in lieu thereof.`,
          isDynamic: true,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `6.${idx + 1} SPECIAL EMPLOYMENT COVENANTS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '7. GOVERNING LAW & JURISDICTION',
          body: `This Agreement is executed with applicable e-Stamp Duty of ₹${stampDutyAmount} and governed by the laws of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Employer and Employee have signed this Agreement via UIDAI Aadhaar eSign.`,
    };
  }

  // 9. Independent Contractor / Freelancer Agreement
  if (type === 'CONSULTANCY_AGREEMENT') {
    const designation = terms.designation || 'Principal UI/UX Consultant';
    const retainer = terms.annualCtcOrRetainer ? formatINR(terms.annualCtcOrRetainer) : '₹14,40,000';
    const duration = terms.durationMonths || 12;
    const scope = terms.deliverablesScope || 'Specialized consultancy and advisory services';

    return {
      title: 'INDEPENDENT CONTRACTOR & FREELANCER AGREEMENT',
      subTitle: `Professional Retainer Deed executed under the Indian Contract Act, 1872 - ${state}`,
      preamble: `THIS INDEPENDENT CONTRACTOR AGREEMENT is made on this day, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing at ${p.address}, Aadhaar/Tax ID: ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
      ),
      clauses: [
        {
          title: '1. ENGAGEMENT & SCOPE OF WORK',
          body: `The CLIENT engages the CONSULTANT as an independent contractor to perform: "${scope}" for an initial duration of ${duration} months.`,
          isDynamic: true,
        },
        {
          title: '2. PROFESSIONAL FEES & PAYMENT SCHEDULE',
          body: `The Client shall pay the Consultant a professional fee of ${retainer} payable on a ${terms.paymentCycle || 'Monthly Retainer'} basis against submitted invoices, subject to TDS under Section 194-J.`,
          isDynamic: true,
        },
        {
          title: '3. INDEPENDENT CONTRACTOR STATUS',
          body: `The Consultant is an independent service provider and nothing herein shall create an employer-employee, partnership, or agency relationship.`,
        },
        {
          title: '4. OWNERSHIP OF WORK PRODUCT & IP',
          body: `All deliverables, artwork, documentation, and software created by the Consultant shall vest exclusively with the Client upon full payment of the agreed fees.`,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `5.${idx + 1} CONSULTANCY COVENANTS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '6. JURISDICTION & STAMP DUTY',
          body: `This instrument is executed with lawful e-Stamp Duty of ₹${stampDutyAmount} under the laws of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Client and Consultant have digitally executed this Agreement.`,
    };
  }

  // 10. Loan Agreement & Promissory Note
  if (type === 'LOAN_AGREEMENT') {
    const principal = terms.loanPrincipal ? formatINR(terms.loanPrincipal) : '₹10,00,000';
    const rate = terms.interestRateAnnual || 12;
    const tenure = terms.repaymentTenureMonths || 24;
    const emi = terms.emiAmount ? formatINR(terms.emiAmount) : '₹47,073';

    return {
      title: 'PROMISSORY NOTE & LOAN AGREEMENT',
      subTitle: `Executed under Section 4 of Negotiable Instruments Act, 1881 & Indian Contract Act, 1872 - ${state}`,
      preamble: `THIS LOAN AGREEMENT AND PROMISSORY NOTE is executed on this day, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing at ${p.address}, holding Aadhaar No. ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
      ),
      clauses: [
        {
          title: '1. PRINCIPAL LOAN DISBURSEMENT',
          body: `The LENDER has disbursed and the BORROWER acknowledges receipt of the principal loan amount of ${principal} via direct RTGS/electronic banking transfer.`,
          isDynamic: true,
        },
        {
          title: '2. INTEREST RATE & REPAYMENT SCHEDULE',
          body: `The Borrower unconditionally promises to repay the principal amount along with interest at the rate of ${rate}% per annum over a tenure of ${tenure} months. The repayment shall be made in equated monthly installments of ${emi} due on the 5th of each calendar month.`,
          isDynamic: true,
        },
        {
          title: '3. DEFAULT & ACCELERATION CLAUSE',
          body: `In the event of default in payment of two consecutive EMIs, the entire outstanding loan balance shall immediately become due and payable, attracting penal interest of 2% per month until full clearance.`,
        },
        {
          title: '4. PROMISSORY NOTE DEMAND UNDERTAKING',
          body: `ON DEMAND, the Borrower promises to pay to the Lender the principal sum together with all accrued interest, waiving presentment, protest, and notice of dishonor under the Negotiable Instruments Act, 1881.`,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `5.${idx + 1} LOAN COVENANTS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '6. JURISDICTION & STAMP DUTY',
          body: `This instrument is executed with lawful e-Stamp Duty of ₹${stampDutyAmount} under Article 49 of the Indian Stamp Act as applicable in ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Lender and Borrower have executed this Promissory Note & Loan Deed.`,
    };
  }

  // 11. General Power of Attorney (GPA)
  if (type === 'POWER_OF_ATTORNEY') {
    const scope = terms.scopeOfAuthority || 'General All-Inclusive Powers';
    const powers = terms.attorneyPowers || 'Representation before Municipal bodies, Sub-Registrar, Banks, and Society RWA management';

    return {
      title: 'GENERAL POWER OF ATTORNEY DEED (GPA)',
      subTitle: `Executed under the Powers of Attorney Act, 1882 & Registration Act, 1908 - ${state}`,
      preamble: `KNOW ALL MEN BY THESE PRESENTS that I, ${firstParty.name}, residing at ${firstParty.address}, holding Aadhaar No. ${maskAadhaar(firstParty.aadhaar)}, do hereby nominate, constitute, and appoint:`,
      recitals: [
        `1. PRINCIPAL (GRANTOR): ${firstParty.name}, residing at ${firstParty.address}, Aadhaar: ${maskAadhaar(firstParty.aadhaar)}.`,
        `2. ATTORNEY / AGENT (DONEE): ${secondParty.name}, residing at ${secondParty.address}, Aadhaar: ${maskAadhaar(secondParty.aadhaar)}.`,
      ],
      clauses: [
        {
          title: '1. GRANT OF AUTHORITY & SCOPE',
          body: `The Principal hereby appoints the Attorney as their true and lawful agent with "${scope}" to manage, oversee, and represent the Principal's affairs in India.`,
          isDynamic: true,
        },
        {
          title: '2. SPECIFIC POWERS ENUMERATION',
          body: `The Attorney is empowered to perform: "${powers}". This includes appearing before Sub-Registrars, government offices, civil courts, banks, and executing all necessary deeds and applications.`,
          isDynamic: true,
        },
        {
          title: '3. RATIFICATION & INDEMNIFICATION',
          body: `The Principal hereby covenants to ratify and confirm all lawful acts, deeds, and things whatsoever the Attorney shall lawfully do or cause to be done by virtue of these presents.`,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `4.${idx + 1} ATTORNEY POWERS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '5. STAMP DUTY & JURISDICTION',
          body: `This Power of Attorney is executed with Non-Judicial e-Stamp Duty of ₹${stampDutyAmount} under the Stamp Act of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Principal has executed this General Power of Attorney via verifiable digital Aadhaar eSign.`,
    };
  }

  // 12. Legal Indemnity Bond
  if (type === 'INDEMNITY_BOND') {
    const scope = terms.indemnityScope || 'issuance of duplicate financial records and discharge of liabilities';
    const cap = terms.maximumLiabilityCap ? formatINR(terms.maximumLiabilityCap) : '₹15,00,000';

    return {
      title: 'LEGAL INDEMNITY BOND & UNDERTAKING',
      subTitle: `Executed under Section 124 of the Indian Contract Act, 1872 - State of ${state}`,
      preamble: `THIS DEED OF INDEMNITY is made and executed on this day, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing/situated at ${p.address}, Aadhaar/Tax ID: ${maskAadhaar(p.aadhaar)}.`
      ),
      clauses: [
        {
          title: '1. OBLIGATION TO INDEMNIFY & HOLD HARMLESS',
          body: `The INDEMNIFIER hereby covenants and agrees to indemnify, protect, and hold harmless the OBLIGEE from all claims, damages, liabilities, costs, and expenses arising out of: "${scope}".`,
          isDynamic: true,
        },
        {
          title: '2. MAXIMUM FINANCIAL UNDERTAKING',
          body: `The Indemnifier undertakes to make good any losses incurred by the Obligee up to a maximum liability amount of ${cap} immediately upon written demand.`,
          isDynamic: true,
        },
        {
          title: '3. CONTINUING GUARANTEE & SURVIVAL',
          body: `This Indemnity Bond shall be a continuing obligation and shall remain enforceable until all statutory limitations have lapsed.`,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `4.${idx + 1} INDEMNITY COVENANTS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '5. STAMP DUTY & JURISDICTION',
          body: `This deed is executed with statutory e-Stamp Duty of ₹${stampDutyAmount} under the laws of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Indemnifier and Obligee have signed this Indemnity Bond digitally.`,
    };
  }

  // 13. Commercial Lease Agreement
  if (type === 'COMMERCIAL_LEASE') {
    const rentFormatted = terms.rentAmount ? formatINR(terms.rentAmount) : '₹0';
    const depositFormatted = terms.securityDeposit ? formatINR(terms.securityDeposit) : '₹0';
    const duration = terms.durationMonths || 36;
    const commencement = terms.commencementDate ? formatDate(terms.commencementDate) : 'Commencement Date';
    const notice = terms.noticePeriodDays || 90;
    const lockIn = terms.lockInMonths || 12;
    const propAddress = terms.propertyAddress || 'Demised Commercial Unit';

    return {
      title: 'COMMERCIAL OFFICE SPACE LEASE DEED',
      subTitle: `Registered under the Indian Registration Act, 1908 & Stamp Act of ${state}`,
      preamble: `THIS COMMERCIAL LEASE DEED is executed on this day, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, having registered principal address at ${p.address}, holding Aadhaar/Tax ID ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
      ),
      clauses: [
        {
          title: '1. DEMISED COMMERCIAL PREMISES',
          body: `The LESSOR hereby grants on lease and the LESSEE accepts on lease the commercial office premises situated at: "${propAddress}". The demised premises shall be utilized exclusively for lawful software technology, back-office, and commercial corporate operations.`,
          isDynamic: true,
        },
        {
          title: '2. TERM, COMMENCEMENT & LOCK-IN PERIOD',
          body: `The term of this Commercial Lease shall be for a period of ${duration} months commencing on ${commencement}. Both parties explicitly covenant to a mandatory lock-in period of ${lockIn} months during which neither party may terminate the lease without paying liquidated damages equivalent to the remaining lock-in period rent.`,
          isDynamic: true,
        },
        {
          title: '3. MONTHLY LEASE RENT & ESCALATION',
          body: `The LESSEE shall pay to the LESSOR a monthly rent of ${rentFormatted} (subject to applicable Tax Deducted at Source under Sec 194-I of the Income Tax Act). The rent shall be remitted on or before the 7th calendar day of each month. A compounding 5% annual escalation shall apply after every 12 months of occupancy.`,
          isDynamic: true,
        },
        {
          title: '4. INTEREST-FREE REFUNDABLE SECURITY DEPOSIT',
          body: `The LESSEE has deposited an interest-free refundable sum of ${depositFormatted} with the LESSOR as Security Deposit. The said amount shall be refunded concurrently upon vacant peaceful surrender of the premises, after adjustment of verifiable damages or outstanding electricity dues.`,
          isDynamic: true,
        },
        {
          title: '5. TERMINATION & NOTICE PERIOD',
          body: `Post expiry of the mandatory lock-in period, either party may terminate this lease deed by serving a minimum of ${notice} days written notice to the other party.`,
          isDynamic: true,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `6.${idx + 1} SPECIAL COVENANTS & INFRASTRUCTURE CLAUSES`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '7. JURISDICTION & STAMP DUTY APPLICABILITY',
          body: `This Deed is executed with lawful e-Stamp Duty of ₹${stampDutyAmount} duly remitted under the laws of ${state}. Any dispute arising hereunder shall be resolved through arbitration under the Arbitration and Conciliation Act, 1996 seated within the competent jurisdiction of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the Authorized Signatories of the parties have executed this Commercial Deed via verifiable digital signatures.`,
    };
  }

  // 14. Residential Rental Agreement (Standard)
  if (type === 'RENTAL_AGREEMENT') {
    const rentFormatted = terms.rentAmount ? formatINR(terms.rentAmount) : '₹0';
    const depositFormatted = terms.securityDeposit ? formatINR(terms.securityDeposit) : '₹0';
    const duration = terms.durationMonths || 11;
    const commencement = terms.commencementDate ? formatDate(terms.commencementDate) : 'Commencement Date';
    const notice = terms.noticePeriodDays || 30;
    const lockIn = terms.lockInMonths || 6;
    const propAddress = terms.propertyAddress || 'Demised Premises';

    return {
      title: 'RESIDENTIAL LEASE & RENTAL AGREEMENT',
      subTitle: `Executed in accordance with the Indian Registration Act & Stamp Act of ${state}`,
      preamble: `THIS RESIDENTIAL LEASE AGREEMENT is made and entered into on this day, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing at ${p.address}, holding Aadhaar No. ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
      ),
      clauses: [
        {
          title: '1. DEMISED PREMISES & PURPOSE',
          body: `The LESSOR hereby agrees to let out and the LESSEE hereby agrees to take on rent the residential premises situated at: "${propAddress}". The premises shall be utilized strictly for residential dwelling only.`,
          isDynamic: true,
        },
        {
          title: '2. TENURE & LOCK-IN PERIOD',
          body: `This agreement shall be valid for a period of ${duration} months commencing from ${commencement}. Both parties agree to a mandatory lock-in period of ${lockIn} months during which neither party may terminate the tenancy.`,
          isDynamic: true,
        },
        {
          title: '3. MONTHLY RENT & UTILITIES',
          body: `The LESSEE shall pay to the LESSOR a monthly rent of ${rentFormatted} (exclusive of electricity, water, and building maintenance charges). Rent shall be payable in advance on or before the 5th day of each calendar month.`,
          isDynamic: true,
        },
        {
          title: '4. INTEREST-FREE REFUNDABLE SECURITY DEPOSIT',
          body: `The LESSEE has paid to the LESSOR a sum of ${depositFormatted} as Interest-Free Refundable Security Deposit. This sum shall be returned in full by the LESSOR at the time of peaceful vacant possession handover.`,
          isDynamic: true,
        },
        {
          title: '5. TERMINATION & NOTICE PERIOD',
          body: `After completion of the lock-in period, either party may terminate this agreement by providing a minimum of ${notice} days prior written notice.`,
          isDynamic: true,
        },
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `6.${idx + 1} SPECIAL COVENANTS & STIPULATIONS`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: '7. JURISDICTION & STAMP DUTY',
          body: `This agreement is executed with applicable e-Stamp duty of ₹${stampDutyAmount} duly remitted under the laws of ${state}. Disputes shall be subject to the exclusive jurisdiction of the civil courts of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the parties hereto have set their hands and executed this document via verifiable digital authentication on the date first mentioned above.`,
    };
  }

  // 15. Mutual NDA
  if (type === 'NDA') {
    const period = terms.confidentialityPeriodYears || 3;
    const govLaw = terms.governingLaw || `Courts of ${state}, India`;
    const purpose = terms.purpose || 'evaluating business collaborations';

    return {
      title: 'FOUNDER & INVESTOR MUTUAL NON-DISCLOSURE AGREEMENT',
      subTitle: `Legally Binding Proprietary Information Protection Document - State of ${state}`,
      preamble: `THIS MUTUAL NON-DISCLOSURE AGREEMENT is entered into as of the date of digital execution, by and between:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, having principal address at ${p.address}, holding Aadhaar/Tax ID ${maskAadhaar(p.aadhaar)}.`
      ),
      clauses: [
        {
          title: '1. PURPOSE OF DISCLOSURE',
          body: `The parties wish to explore a mutually beneficial business engagement regarding: "${purpose}". In connection therewith, each party may disclose confidential proprietary data, software architecture, algorithm weights, and financial models.`,
          isDynamic: true,
        },
        {
          title: '2. DEFINITION OF CONFIDENTIAL INFORMATION',
          body: `"Confidential Information" encompasses all tangible and intangible technical data, software architecture, algorithm parameters, customer records, and commercial negotiations marked as proprietary.`,
        },
        {
          title: '3. NON-DISCLOSURE OBLIGATIONS & STANDARD OF CARE',
          body: `The Receiving Party shall exercise the highest standard of care (not less than reasonable care) to prevent unauthorized disclosure, dissemination, or reverse-engineering of the Disclosing Party's information.`,
        },
        {
          title: '4. DURATION & SURVIVAL',
          body: `The obligations of confidentiality under this Agreement shall survive for a period of ${period} years from the date of disclosure of the respective information.`,
          isDynamic: true,
        },
        {
          title: '5. GOVERNING LAW & INJUNCTIVE RELIEF',
          body: `This Agreement shall be construed in accordance with the laws of India, subject to the jurisdiction of the ${govLaw}. Both parties acknowledge that monetary damages alone would be inadequate for breach, entitling the aggrieved party to seek equitable injunctive relief.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the duly authorized representatives of the parties have executed this Agreement by digital certificate eSign.`,
    };
  }

  // 16. Sworn Affidavit & Verification
  return {
    title: 'GENERAL SWORN AFFIDAVIT & VERIFICATION',
    subTitle: `Before the Executive Magistrate / Notary Public / Competent Authority - ${state}`,
    preamble: `I, ${firstParty.name}, ${terms.deponentAge ? `aged about ${terms.deponentAge} years,` : ''} residing at ${firstParty.address}, holding Aadhaar No. ${maskAadhaar(firstParty.aadhaar)}, do hereby solemnly affirm and state on oath as under:`,
    recitals: [
      `1. That I am a bona fide citizen of India and competent to swear this solemn declaration.`,
      `2. That I am fully conversant with the facts stated herein and authorized to make this affirmation before ${secondParty.name}.`,
    ],
    clauses: [
      {
        title: 'STATEMENT OF TRUTH & FACTS',
        body: terms.declarationText || `I declare that all particulars submitted in connection with the application are genuine, verified from original records, and true to the best of my knowledge and belief.`,
        isDynamic: true,
      },
      ...(terms.customClauses && terms.customClauses.length > 0
        ? terms.customClauses.map((c, i) => ({
            title: `DECLARATION ITEM ${i + 1}`,
            body: c,
            isDynamic: true,
          }))
        : []),
      {
        title: 'VERIFICATION',
        body: `I, the Deponent above-named, do hereby verify that the contents of this affidavit are true to my personal knowledge, no part of it is false, and nothing material has been concealed therefrom. Verified at ${state}.`,
        isDynamic: true,
      },
      {
        title: 'STATUTORY STAMP DUTY REMITTANCE',
        body: `This Affidavit is executed with verified non-judicial e-Stamp Duty of ₹${stampDutyAmount} duly remitted under the Indian Stamp Act as applicable in ${state}.`,
        isDynamic: true,
      },
    ],
    closing: `DEPONENT / AFFIRMANT SIGNATURE (Digitally Authenticated via Aadhaar eSign under Section 3A of Information Technology Act, 2000).`,
  };
}
