import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { aadhaar, partyName, phone } = body;

    const cleanAadhaar = (aadhaar || '').replace(/\D/g, '');
    if (cleanAadhaar.length !== 12) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 12-digit Aadhaar number.' },
        { status: 400 }
      );
    }

    // Simulate 800ms UIDAI CIDR gateway latency
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Generate simulated 6-digit OTP
    const mockOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const maskedMobile = phone ? phone.replace(/(\+91\s?\d{2})\d{4}(\d{4})/, '$1XXXX$2') : '+91 98XXXX1234';

    return NextResponse.json({
      success: true,
      message: `OTP sent to mobile registered with Aadhaar (linked to ${maskedMobile})`,
      mockOtp, // Returned for sandbox simulator autofill & toast convenience
      transactionId: `UIDAI-TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      expiresInSeconds: 600,
      signerName: partyName,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'UIDAI OTP Gateway service timeout. Please try again.' },
      { status: 500 }
    );
  }
}
