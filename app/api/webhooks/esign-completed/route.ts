import { NextRequest, NextResponse } from 'next/server';
import { generatePseudoSHA256, generateUUID } from '@/lib/utils';

export async function POST(req: NextRequest) {
  const startTime = Date.now();
  try {
    const body = await req.json();
    const { document } = body;

    if (!document) {
      return NextResponse.json(
        { success: false, error: 'Document payload is required.' },
        { status: 400 }
      );
    }

    // Simulate 600ms webhook processing & PDF sealing time
    await new Promise((resolve) => setTimeout(resolve, 600));

    const finalDocHash = generatePseudoSHA256(
      `SEALED-${document.id}-${document.estamp?.certNumber || 'NO_STAMP'}-${document.firstParty?.signDetails?.hash || ''}-${document.secondParty?.signDetails?.hash || ''}`
    );

    const now = new Date().toISOString();

    const whatsappResult = {
      status: 'delivered',
      messageId: `wamid.HBgLOTE5ODQ1MDEyMzQ1FQIAEhgg${generateUUID().slice(0, 16)}`,
      recipients: [document.firstParty.phone, document.secondParty.phone],
      template: 'legal_doc_executed_v2',
      attachment: `${document.title.replace(/\s+/g, '_')}_Sealed.pdf`,
      timestamp: now,
    };

    const sendgridResult = {
      status: 'delivered',
      messageId: `msg_${generateUUID().slice(0, 24)}@sg.legaldocs.in`,
      recipients: [document.firstParty.email, document.secondParty.email],
      subject: `[Executed Copy] ${document.title} - ${document.estamp?.certNumber || document.id}`,
      attachment: `${document.title.replace(/\s+/g, '_')}_Sealed.pdf`,
      timestamp: now,
    };

    const responsePayload = {
      success: true,
      event: 'document.esign.completed',
      documentId: document.id,
      sealedHash: finalDocHash,
      dispatch: {
        whatsapp: whatsappResult,
        email: sendgridResult,
      },
      auditReceipt: {
        timestamp: now,
        signaturesCount: 2,
        isStampAttached: !!document.estamp,
        tamperProofHash: finalDocHash,
      },
    };

    const latencyMs = Date.now() - startTime;

    return NextResponse.json(
      {
        ...responsePayload,
        _debug: {
          latencyMs,
          webhookEndpoint: '/api/webhooks/esign-completed',
          httpStatus: 200,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Internal Webhook dispatch failure.',
      },
      { status: 500 }
    );
  }
}
