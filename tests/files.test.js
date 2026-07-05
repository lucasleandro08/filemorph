import { describe, expect, it } from 'vitest';
import { detectKind, convertedName, croppedName, pageFileName } from '../src/files.js';

describe('detectKind', () => {
  it('identifica PDF', () => {
    expect(detectKind({ type: 'application/pdf' })).toBe('pdf');
  });

  it('identifica PNG, JPEG e WebP como imagem', () => {
    expect(detectKind({ type: 'image/png' })).toBe('image');
    expect(detectKind({ type: 'image/jpeg' })).toBe('image');
    expect(detectKind({ type: 'image/webp' })).toBe('image');
  });

  it('usa a extensão quando o sistema não informa o MIME type', () => {
    expect(detectKind({ type: '', name: 'foto.webp' })).toBe('image');
    expect(detectKind({ type: '', name: 'FOTO.WEBP' })).toBe('image');
    expect(detectKind({ type: 'application/octet-stream', name: 'scan.pdf' })).toBe('pdf');
    expect(detectKind({ type: '', name: 'foto.jpg' })).toBe('image');
  });

  it('rejeita qualquer outro formato', () => {
    expect(detectKind({ type: 'image/gif', name: 'anim.gif' })).toBeNull();
    expect(detectKind({ type: 'application/msword', name: 'doc.doc' })).toBeNull();
    expect(detectKind({ type: '', name: 'sem-extensao' })).toBeNull();
  });
});

describe('nomes dos arquivos exportados', () => {
  it('troca a extensão ao converter', () => {
    expect(convertedName('foto.png', 'pdf')).toBe('foto.pdf');
  });

  it('preserva pontos no meio do nome', () => {
    expect(convertedName('relatorio.final.pdf', 'png')).toBe('relatorio.final.png');
  });

  it('aceita nome sem extensão', () => {
    expect(convertedName('documento', 'pdf')).toBe('documento.pdf');
  });

  it('marca recortes com sufixo', () => {
    expect(croppedName('foto.jpg', 'png')).toBe('foto-recorte.png');
  });

  it('numera as páginas exportadas de um PDF', () => {
    expect(pageFileName('apostila.pdf', 3, 'jpeg')).toBe('apostila-pagina-3.jpeg');
  });
});
