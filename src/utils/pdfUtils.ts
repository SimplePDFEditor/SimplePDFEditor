import { PDFDocument as PDFLibDocument } from 'pdf-lib';
import { Annotation } from '../types/pdf.types';

export async function loadPDFFromFile(file: File): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

export async function savePDFWithAnnotations(
  originalPdfBytes: ArrayBuffer,
  annotations: Annotation[]
): Promise<Uint8Array> {
  const pdfDoc = await PDFLibDocument.load(originalPdfBytes);
  const pages = pdfDoc.getPages();

  // Group annotations by page
  const annotationsByPage = annotations.reduce((acc, annotation) => {
    if (!acc[annotation.page]) {
      acc[annotation.page] = [];
    }
    acc[annotation.page].push(annotation);
    return acc;
  }, {} as Record<number, Annotation[]>);

  // Add annotations to each page
  for (const [pageNum, pageAnnotations] of Object.entries(annotationsByPage)) {
    const page = pages[parseInt(pageNum)];
    const { height } = page.getSize();

    for (const annotation of pageAnnotations) {
      if (annotation.type === 'text' && annotation.content) {
        page.drawText(annotation.content, {
          x: annotation.x,
          y: height - annotation.y - (annotation.fontSize || 16),
          size: annotation.fontSize || 16,
          color: hexToRgb(annotation.color || '#000000'),
        });
      }
    }
  }

  return await pdfDoc.save();
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
      }
    : { r: 0, g: 0, b: 0 };
}

export function downloadPDF(pdfBytes: Uint8Array, filename: string) {
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
