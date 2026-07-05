const KIND_BY_MIME = {
  'application/pdf': 'pdf',
  'image/png': 'image',
  'image/jpeg': 'image',
  'image/webp': 'image',
};

const KIND_BY_EXTENSION = {
  pdf: 'pdf',
  png: 'image',
  jpg: 'image',
  jpeg: 'image',
  webp: 'image',
};

export function detectKind(file) {
  return KIND_BY_MIME[file.type] ?? KIND_BY_EXTENSION[extension(file.name)] ?? null;
}

export function convertedName(originalName, extension) {
  return `${baseName(originalName)}.${extension}`;
}

export function croppedName(originalName, extension) {
  return `${baseName(originalName)}-recorte.${extension}`;
}

export function pageFileName(originalName, pageNumber, extension) {
  return `${baseName(originalName)}-pagina-${pageNumber}.${extension}`;
}

function baseName(fileName) {
  return fileName.replace(/\.[^.]+$/, '');
}

function extension(fileName = '') {
  return fileName.split('.').pop().toLowerCase();
}
