import { NextRequest, NextResponse } from 'next/server';
import { generateCertNumber, generateGRN, numberToWordsIndian } from '@/lib/utils';
import { INDIAN_STATES } from '@/lib/sampleData';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { state, stampDutyAmount, firstPartyName, secondPartyName, docTitle } = body;

    // Simulate realistic 1.8s external e-Stamping API rail latency (StockHolding / State Treasury integration)
    await new Promise((resolve) => setTimeout(resolve, 1800));

    const stateObj = INDIAN_STATES.find((s) => s.name === state) || INDIAN_STATES[0];
    const certNumber = generateCertNumber(stateObj.code);
    const grnNumber = generateGRN();
    const now = new Date().toISOString();
    const stampAmount = Number(stampDutyAmount) || 100;

    const qrPayload = JSON.stringify({
      issuer: 'SHCIL_E_STAMP_AUTHORITY_INDIA',
      certNo: certNumber,
      grn: grnNumber,
      state: stateObj.name,
      stampDuty: stampAmount,
      firstParty: firstPartyName,
      secondParty: secondPartyName,
      issuedAt: now,
      verified: true,
    });

    const estampCertificate = {
      certNumber,
      grnNumber,
      state: stateObj.name,
      stampDuty: stampAmount,
      stampDutyWords: numberToWordsIndian(stampAmount),
      issuedAt: now,
      description: `Article 12 / 35 - ${docTitle || 'Agreement / Affidavit'}`,
      accountRef: `SHCIL-ACC-ND-${Math.floor(100000 + Math.random() * 900000)}`,
      firstPartyName: firstPartyName || 'First Party',
      secondPartyName: secondPartyName || 'Second Party',
      considerationAmount: 'As specified in Agreement terms',
      qrData: qrPayload,
    };

    return NextResponse.json({
      success: true,
      estamp: estampCertificate,
      message: `e-Stamp Certificate ${certNumber} successfully issued by ${stateObj.name} Treasury.`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to procure e-stamp certificate.' },
      { status: 500 }
    );
  }
}
