# FileMorph

Conversor de arquivos 100% client-side: nenhum arquivo sai do navegador e um refresh limpa tudo.

## Funcionalidades

- **PDF → PNG/JPEG** — renderiza as páginas com pdf.js e exporta uma imagem por página.
- **PNG/JPEG/WebP → PDF** — embute a imagem num PDF do tamanho exato dela com pdf-lib.
- **WebP → PNG/JPEG** — converte a imagem inteira de formato.
- **Recorte de imagem** — seleção visual com Cropper.js, exporta só a área recortada em PNG, JPEG ou PDF.

## Rodando

### Com Docker (recomendado)

```bash
docker compose up
```

Abre em http://localhost:8080. O build roda os testes e gera a versão de
produção servida por nginx.

### Local (desenvolvimento)

```bash
npm install
npm run dev    # abre em http://localhost:5173
npm test       # roda os testes (Vitest)
```

## Estrutura

```
src/
  main.jsx                   entrada React
  App.jsx                    estado do arquivo aberto e roteamento entre workspaces
  components/
    DropZone.jsx             upload por clique ou drag-and-drop
    FeatureCards.jsx         estado vazio com as features
    ImageWorkspace.jsx       Cropper.js + exportações da imagem
    PdfWorkspace.jsx         páginas renderizadas + downloads por página
  files.js                   detecção de tipo e nomes dos arquivos exportados
  download.js                dispara o download de um Blob
  converters/
    image-to-pdf.js          PNG/JPEG → PDF (pdf-lib)
    pdf-to-images.js         PDF → canvas → PNG/JPEG (pdf.js)
tests/                       Vitest, com fixtures de imagem reais
```
