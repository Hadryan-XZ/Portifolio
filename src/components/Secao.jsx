// Moldura reutilizável das seções: título com linha de trilha e conteúdo.
// Props: id (usado para ligar o título à seção), titulo e children (o conteúdo).
export default function Secao({ id, titulo, children }) {
  return (
    <section className="secao" aria-labelledby={`${id}-titulo`}>
      <div className="container">
        <h2 id={`${id}-titulo`} className="secao__titulo">
          {titulo}
        </h2>
        {children}
      </div>
    </section>
  );
}
