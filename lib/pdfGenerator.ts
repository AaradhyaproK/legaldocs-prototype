import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { LegalDocument } from '@/types';

export async function generateAndDownloadPdf(docData: LegalDocument) {
  if (typeof window === 'undefined') return;

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 8;
  const printWidth = pageWidth - margin * 2;
  const printHeight = pageHeight - margin * 2;

  let pagesAdded = 0;

  // 1. Capture Page 1 (e-Stamp Certificate or Placeholder)
  const page1El = window.document.getElementById('canvas-page-1') || window.document.getElementById('page-estamp-certificate');
  if (page1El) {
    const canvas1 = await html2canvas(page1El, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#fffdf5',
      windowWidth: 1200,
    });
    const imgData1 = canvas1.toDataURL('image/jpeg', 0.95);
    const imgHeight1 = (canvas1.height * printWidth) / canvas1.width;
    pdf.addImage(imgData1, 'JPEG', margin, margin, printWidth, Math.min(imgHeight1, printHeight));
    pagesAdded++;
  }

  // 2. Capture Page 2 (Agreement Clauses & Signatures)
  const page2El = window.document.getElementById('canvas-page-2') || window.document.getElementById('page-agreement-body');
  if (page2El) {
    if (pagesAdded > 0) {
      pdf.addPage();
    }
    const canvas2 = await html2canvas(page2El, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 1200,
    });
    const imgData2 = canvas2.toDataURL('image/jpeg', 0.95);
    const imgHeight2 = (canvas2.height * printWidth) / canvas2.width;
    pdf.addImage(imgData2, 'JPEG', margin, margin, printWidth, Math.min(imgHeight2, printHeight));
    pagesAdded++;
  }

  // 3. Capture Page 3 (Cryptographic Audit Trail)
  const page3El = window.document.getElementById('canvas-page-3') || window.document.getElementById('page-audit-trail');
  if (page3El && (docData.status === 'COMPLETED' || docData.auditTrail?.length > 1)) {
    pdf.addPage();
    const canvas3 = await html2canvas(page3El, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 1200,
    });
    const imgData3 = canvas3.toDataURL('image/jpeg', 0.95);
    const imgHeight3 = (canvas3.height * printWidth) / canvas3.width;
    pdf.addImage(imgData3, 'JPEG', margin, margin, printWidth, Math.min(imgHeight3, printHeight));
    pagesAdded++;
  }

  // Fallback if DOM elements were not queryable
  if (pagesAdded === 0) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(16);
    pdf.text(docData.title.toUpperCase(), margin, 20);
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Instrument Ref: ${docData.id} | State: ${docData.state}`, margin, 30);
    pdf.text(`Executed via LegalDocs Automated Digital Platform`, margin, 40);
  }

  const safeTitle = (docData.title || 'Legal_Document').replace(/[^a-zA-Z0-9_-]/g, '_');
  const fileName = `${safeTitle}_Executed_eSigned_${Date.now().toString().slice(-4)}.pdf`;
  pdf.save(fileName);
}
