// Linha do tempo de experiências. Props: experiencias (lista de objetos).
export default function ListaExperiencias({ experiencias }) {
  return (
    <ol className="linha-do-tempo">
      {experiencias.map((experiencia) => (
        <li key={experiencia.cargo} className="experiencia">
          <h3 className="experiencia__cargo">{experiencia.cargo}</h3>
          <div className="experiencia__meta">
            <span>{experiencia.local}</span>
            <span>{experiencia.periodo}</span>
          </div>
          <p>{experiencia.descricao}</p>
        </li>
      ))}
    </ol>
  );
}
