import { PDFDocument } from 'pdf-lib';

export async function imageToPdf(imageBytes, mimeType) {
  const pdf = await PDFDocument.create();
  const image = await embedImage(pdf, imageBytes, mimeType);
  const page = pdf.addPage([image.width, image.height]);
  page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
  return pdf.save();
}

function embedImage(pdf, bytes, mimeType) {
  if (mimeType === 'image/png') return pdf.embedPng(bytes);
  if (mimeType === 'image/jpeg') return pdf.embedJpg(bytes);
  throw new Error(`Formato não suportado: ${mimeType}`);
}
