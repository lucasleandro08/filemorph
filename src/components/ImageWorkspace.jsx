import { useEffect, useRef, useState } from 'react';
import Cropper from 'cropperjs';
import { convertedName, croppedName } from '../files.js';
import { downloadBlob } from '../download.js';
import { imageToPdf } from '../converters/image-to-pdf.js';
import { canvasToBlob } from '../converters/pdf-to-images.js';

const EXTENSION_BY_MIME = { 'image/png': 'png', 'image/jpeg': 'jpeg' };
const PDF_EMBEDDABLE_TYPES = new Set(['image/png', 'image/jpeg']);

export default function ImageWorkspace({ file }) {
  const imageRef = useRef(null);
  const cropperRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    imageRef.current.src = url;
    cropperRef.current = new Cropper(imageRef.current, {
      viewMode: 1,
      autoCropArea: 0.6,
      ready: () => setReady(true),
    });
    return () => {
      cropperRef.current.destroy();
      URL.revokeObjectURL(url);
    };
  }, [file]);

  function croppedCanvas(mimeType) {
    const options = mimeType === 'image/jpeg' ? { fillColor: '#fff' } : {};
    return cropperRef.current.getCroppedCanvas(options);
  }

  function fullImageCanvas(mimeType) {
    const image = imageRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext('2d');
    if (mimeType === 'image/jpeg') {
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(image, 0, 0);
    return canvas;
  }

  async function downloadCrop(mimeType) {
    const blob = await canvasToBlob(croppedCanvas(mimeType), mimeType);
    downloadBlob(blob, croppedName(file.name, EXTENSION_BY_MIME[mimeType]));
  }

  async function downloadCropAsPdf() {
    const blob = await canvasToBlob(croppedCanvas('image/png'), 'image/png');
    const pdfBytes = await imageToPdf(new Uint8Array(await blob.arrayBuffer()), 'image/png');
    downloadBlob(new Blob([pdfBytes], { type: 'application/pdf' }), croppedName(file.name, 'pdf'));
  }

  async function downloadImage(mimeType) {
    const blob = await canvasToBlob(fullImageCanvas(mimeType), mimeType);
    downloadBlob(blob, convertedName(file.name, EXTENSION_BY_MIME[mimeType]));
  }

  async function downloadImageAsPdf() {
    const { bytes, mimeType } = await pdfSource();
    const pdfBytes = await imageToPdf(bytes, mimeType);
    downloadBlob(new Blob([pdfBytes], { type: 'application/pdf' }), convertedName(file.name, 'pdf'));
  }

  async function pdfSource() {
    if (PDF_EMBEDDABLE_TYPES.has(file.type)) {
      return { bytes: new Uint8Array(await file.arrayBuffer()), mimeType: file.type };
    }
    const blob = await canvasToBlob(fullImageCanvas('image/png'), 'image/png');
    return { bytes: new Uint8Array(await blob.arrayBuffer()), mimeType: 'image/png' };
  }

  if (loadFailed) {
    return <p className="error">Não consegui abrir essa imagem. O arquivo pode estar corrompido.</p>;
  }

  return (
    <section className="workspace">
      <div className="toolbar">
        <span className="toolbar-label">Baixar recorte</span>
        <button disabled={!ready} onClick={() => downloadCrop('image/png')}>PNG</button>
        <button disabled={!ready} onClick={() => downloadCrop('image/jpeg')}>JPEG</button>
        <button disabled={!ready} onClick={downloadCropAsPdf}>PDF</button>
      </div>
      <div className="toolbar">
        <span className="toolbar-label">Converter imagem inteira</span>
        <button disabled={!ready} onClick={() => downloadImage('image/png')}>PNG</button>
        <button disabled={!ready} onClick={() => downloadImage('image/jpeg')}>JPEG</button>
        <button disabled={!ready} onClick={downloadImageAsPdf}>PDF</button>
      </div>
      <div className="crop-frame">
        <img ref={imageRef} alt="Imagem para recorte" onError={() => setLoadFailed(true)} />
      </div>
    </section>
  );
}
