const FEATURES = [
  {
    title: 'Recortar e converter imagem',
    text: 'Envie um PNG, JPEG ou WebP, selecione a área que quiser e baixe o recorte ou a imagem inteira em outro formato.',
  },
  {
    title: 'PDF → PNG/JPEG',
    text: 'Cada página do PDF vira uma imagem, com download individual ou de todas de uma vez.',
  },
  {
    title: 'PNG/JPEG → PDF',
    text: 'A imagem inteira — ou só o recorte — vira um PDF do tamanho exato dela.',
  },
];

export default function FeatureCards() {
  return (
    <div className="features">
      {FEATURES.map(({ title, text }) => (
        <article key={title} className="feature-card">
          <h2>{title}</h2>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
