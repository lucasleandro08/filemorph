import { useEffect, useRef, useState } from 'react';
import { renderPdfPages, canvasToBlob } from '../converters/pdf-to-images.js';
import { pageFileName } from '../files.js';
import { downloadBlob } from '../download.js';

const EXTENSION_BY_MIME = { 'image/png': 'png', 'image/jpeg': 'jpeg' };

export default function PdfWorkspace({ file }) {
  const canvasesRef = useRef([]);
  const [previews, setPreviews] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const canvases = await renderPdfPages(bytes);
      if (cancelled) return;
      canvasesRef.current = canvases;
      setPreviews(canvases.map((canvas) => canvas.toDataURL('image/png')));
      setStatus('ready');
    })().catch(() => {
      if (!cancelled) setStatus('error');
    });
    return () => {
      cancelled = true;
    };
  }, [file]);

  async function downloadPage(index, mimeType) {
    const blob = await canvasToBlob(canvasesRef.current[index], mimeType);
    downloadBlob(blob, pageFileName(file.name, index + 1, EXTENSION_BY_MIME[mimeType]));
  }

  async function downloadAll(mimeType) {
    for (let index = 0; index < canvasesRef.current.length; index++) {
      await downloadPage(index, mimeType);
    }
  }

  if (status === 'loading') return <p className="status">Renderizando o PDF…</p>;
  if (status === 'error') return <p className="error">Não consegui ler esse PDF.</p>;

  return (
    <section className="workspace">
      <div className="toolbar">
        <span className="page-count">{previews.length} página(s)</span>
        <button onClick={() => downloadAll('image/png')}>Baixar todas (PNG)</button>
        <button onClick={() => downloadAll('image/jpeg')}>Baixar todas (JPEG)</button>
      </div>
      {previews.map((src, index) => (
        <article className="page" key={index}>
          <header>
            <span>Página {index + 1}</span>
            <div className="page-actions">
              <button onClick={() => downloadPage(index, 'image/png')}>PNG</button>
              <button onClick={() => downloadPage(index, 'image/jpeg')}>JPEG</button>
            </div>
          </header>
          <img src={src} alt={`Página ${index + 1}`} />
        </article>
      ))}
    </section>
  );
}
