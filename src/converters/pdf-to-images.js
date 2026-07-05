import * as pdfjs from 'pdfjs-dist';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const RENDER_SCALE = 2;
const JPEG_QUALITY = 0.92;

export async function renderPdfPages(pdfBytes) {
  const pdf = await pdfjs.getDocument({ data: pdfBytes }).promise;
  const canvases = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    canvases.push(await renderPage(await pdf.getPage(pageNumber)));
  }
  return canvases;
}

async function renderPage(page) {
  const viewport = page.getViewport({ scale: RENDER_SCALE });
  const canvas = document.createElement('canvas');
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  return canvas;
}

export function canvasToBlob(canvas, mimeType) {
  return new Promise((resolve) => canvas.toBlob(resolve, mimeType, JPEG_QUALITY));
}
