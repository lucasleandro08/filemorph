import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { imageToPdf } from '../src/converters/image-to-pdf.js';

const fixture = (name) => readFile(new URL(`./fixtures/${name}`, import.meta.url));

describe('imageToPdf', () => {
  it.each([
    ['amostra.png', 'image/png'],
    ['amostra.jpg', 'image/jpeg'],
  ])('converte %s em um PDF de uma página com o tamanho exato da imagem', async (name, mimeType) => {
    const pdfBytes = await imageToPdf(await fixture(name), mimeType);

    const pdf = await PDFDocument.load(pdfBytes);
    expect(pdf.getPageCount()).toBe(1);

    const { width, height } = pdf.getPage(0).getSize();
    expect(width).toBe(2);
    expect(height).toBe(3);
  });

  it('recusa formatos que não sabe embutir', async () => {
    await expect(imageToPdf(new Uint8Array(), 'image/gif')).rejects.toThrow('image/gif');
  });
});
