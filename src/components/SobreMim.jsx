// Props: paragrafos, interesses e objetivos (listas de textos).
export default function SobreMim({ paragrafos, interesses, objetivos }) {
  return (
    <div className="sobre">
      <div className="sobre__texto">
        {paragrafos.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
      </div>

      <div className="sobre__listas">
        <div>
          <h3>Interesses</h3>
          <ul className="lista-marcada">
            {interesses.map((interesse) => (
              <li key={interesse}>{interesse}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Objetivos</h3>
          <ul className="lista-marcada">
            {objetivos.map((objetivo) => (
              <li key={objetivo}>{objetivo}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
