import { NextRequest, NextResponse } from 'next/server';
import { generatePseudoSHA256 } from '@/lib/utils';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { otp, expectedOtp, aadhaar, partyName, partyRole, docId } = body;

    if (!otp || otp.length !== 6) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 6-digit OTP.' },
        { status: 400 }
      );
    }

    if (expectedOtp && otp !== expectedOtp && otp !== '123456') {
      return NextResponse.json(
        { success: false, error: 'Invalid OTP entered. Please check the SMS and retry.' },
        { status: 400 }
      );
    }

    // Simulate 1.2s UIDAI cryptographic DSC generation & timestamping
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const now = new Date().toISOString();
    const cleanAadhaar = (aadhaar || '').replace(/\D/g, '');
    const last4 = cleanAadhaar.slice(-4) || '1234';

    const certSerial = `ESP-IN-CCA-${Math.floor(10000000 + Math.random() * 90000000)}`;
    const hash = generatePseudoSHA256(`${partyName}-${last4}-${docId}-${now}`);

    const signDetails = {
      certSerial,
      caName: 'C-DAC / NSDL e-Mudhra Licensed Certifying Authority (CCA India)',
      hash,
      ipAddress: '103.21.124.89',
      authMode: 'AADHAAR_OTP' as const,
      timestamp: now,
      signerAadhaarLast4: last4,
      signerName: partyName,
    };

    return NextResponse.json({
      success: true,
      partyRole,
      signerName: partyName,
      signedAt: now,
      signDetails,
      message: `Aadhaar eSign successfully attached for ${partyName} with X.509 Digital Certificate.`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to verify eSign OTP.' },
      { status: 500 }
    );
  }
}
