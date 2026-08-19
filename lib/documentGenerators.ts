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

  // Custom User Document
  if (type === 'CUSTOM_DOCUMENT' || terms.isCustomContent) {
    const rawBody = terms.customDocumentBody || '';
    const rawClauses = rawBody.split('\n\n').filter(Boolean);

    const parsedClauses = rawClauses.map((block, idx) => {
      const lines = block.split('\n');
      const titleLine = lines[0].startsWith('1.') || lines[0].startsWith('2.') || lines[0].startsWith('3.') || lines[0].startsWith('4.') || lines[0].startsWith('5.') || lines[0].startsWith('6.') || lines[0].startsWith('7.') || lines[0].startsWith('8.') || lines[0].startsWith('9.')
        ? lines[0]
        : `CLAUSE ${idx + 1}: ${lines[0].slice(0, 40)}`;
      const bodyLines = lines.length > 1 ? lines.slice(1).join(' ') : lines[0];

      return {
        title: titleLine,
        body: bodyLines,
        isDynamic: true,
      };
    });

    return {
      title: terms.customTitle || doc.title || 'CUSTOM LEGAL INSTRUMENT & DEED',
      subTitle: `Executed under the Indian Contract Act, 1872 & Stamp Act of ${state}`,
      preamble: terms.customPreamble || `THIS LEGAL INDENTURE is entered into on this day between the authenticated parties:`,
      recitals: parties.map((p, idx) => 
        `${idx + 1}. ${p.label.toUpperCase()}: ${p.name}, residing at ${p.address}, holding Aadhaar No. ${maskAadhaar(p.aadhaar)} ${p.pan ? `and PAN ${p.pan}` : ''}.`
      ),
      clauses: [
        ...parsedClauses,
        ...(terms.customClauses && terms.customClauses.length > 0
          ? terms.customClauses.map((clause, idx) => ({
              title: `ADDITIONAL COVENANT ${idx + 1}`,
              body: clause,
              isDynamic: true,
            }))
          : []),
        {
          title: 'JURISDICTION & APPLICABLE STAMP DUTY',
          body: `This custom instrument is executed with lawful e-Stamp Duty of ₹${stampDutyAmount} duly remitted under the laws of ${state}. Disputes shall be subject to the exclusive jurisdiction of the courts of ${state}.`,
          isDynamic: true,
        },
      ],
      closing: `IN WITNESS WHEREOF, the authenticated signatories have set their hands and executed this document via verifiable digital authentication.`,
    };
  }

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

  // AFFIDAVIT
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
    ],
    closing: `DEPONENT / AFFIRMANT SIGNED DIGITALLY UNDER OATH`,
  };
}
