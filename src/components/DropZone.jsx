import { useRef, useState } from 'react';

export default function DropZone({ onFile, compact }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    if (event.dataTransfer.files.length > 0) onFile(event.dataTransfer.files[0]);
  }

  function handleChange(event) {
    if (event.target.files.length > 0) onFile(event.target.files[0]);
    event.target.value = '';
  }

  const classes = ['drop-zone', compact && 'compact', dragging && 'dragging']
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      onClick={() => inputRef.current.click()}
      onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <strong>{compact ? 'Abrir outro arquivo' : 'Arraste um arquivo aqui ou clique para escolher'}</strong>
      <small>PDF, PNG, JPEG ou WebP</small>
      <input
        ref={inputRef}
        id="file-input"
        type="file"
        accept="application/pdf,image/png,image/jpeg,image/webp"
        hidden
        onChange={handleChange}
      />
    </div>
  );
}
