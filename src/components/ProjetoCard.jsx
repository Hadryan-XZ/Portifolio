import { useState } from 'react';

// Card de um projeto. Props: projeto (objeto vindo de data/dados.js).
export default function ProjetoCard({ projeto }) {
  const { id, titulo, status, resumo, tecnologias, detalhes, repositorio, demo } = projeto;

  // Cada card tem o seu próprio estado: aberto (true) ou fechado (false).
  const [aberto, setAberto] = useState(false);
  const idDetalhes = `detalhes-${id}`;

  return (
    <article className="projeto">
      <header className="projeto__cabecalho">
        <h3 className="projeto__titulo">{titulo}</h3>
        <span className="projeto__status">{status}</span>
      </header>

      <p>{resumo}</p>

      <ul className="projeto__tecnologias" aria-label="Tecnologias usadas">
        {tecnologias.map((tecnologia) => (
          <li key={tecnologia} className="tag">
            {tecnologia}
          </li>
        ))}
      </ul>

      <div>
        <button
          type="button"
          className="projeto__alternar"
          aria-expanded={aberto}
          aria-controls={idDetalhes}
          onClick={() => setAberto((atual) => !atual)}
        >
          {aberto ? 'Ocultar detalhes' : 'Ver detalhes'}
        </button>

        <div id={idDetalhes} className={`projeto__detalhes${aberto ? ' projeto__detalhes--aberto' : ''}`}>
          <div className="projeto__detalhes-conteudo">
            <ul className="lista-marcada">
              {detalhes.map((detalhe) => (
                <li key={detalhe}>{detalhe}</li>
              ))}
            </ul>

            {/* Os links só aparecem se você preencheu o endereço em dados.js */}
            {(repositorio || demo) && (
              <div className="projeto__links">
                {repositorio && (
                  <a href={repositorio} target="_blank" rel="noreferrer">
                    Ver código no GitHub
                  </a>
                )}
                {demo && (
                  <a href={demo} target="_blank" rel="noreferrer">
                    Abrir projeto online
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
