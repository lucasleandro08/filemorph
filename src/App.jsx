import { useState } from 'react';
import DropZone from './components/DropZone.jsx';
import FeatureCards from './components/FeatureCards.jsx';
import ImageWorkspace from './components/ImageWorkspace.jsx';
import PdfWorkspace from './components/PdfWorkspace.jsx';
import { detectKind } from './files.js';

export default function App() {
  const [current, setCurrent] = useState(null);
  const [error, setError] = useState('');

  function openFile(file) {
    const kind = detectKind(file);
    if (!kind) {
      setError('Formato não suportado. Envie um PDF, PNG, JPEG ou WebP.');
      return;
    }
    setError('');
    setCurrent({ file, kind, id: crypto.randomUUID() });
  }

  return (
    <main>
      <header>
        <h1>Conversor de Arquivos</h1>
        <p>PDF ⇄ PNG/JPEG e recorte de imagens — tudo no seu navegador, nada sobe para servidor.</p>
      </header>

      <DropZone onFile={openFile} compact={Boolean(current)} />
      {error && <p className="error">{error}</p>}

      {!current && <FeatureCards />}
      {current?.kind === 'image' && <ImageWorkspace key={current.id} file={current.file} />}
      {current?.kind === 'pdf' && <PdfWorkspace key={current.id} file={current.file} />}
    </main>
  );
}
