import { Link } from 'react-router-dom';

import FotoChip from './FotoChip.jsx';
import TrilhasDecorativas from './TrilhasDecorativas.jsx';

// Primeira parte da página inicial: nome, descrição e foto.
// Props: nome, papel, resumo e foto (todos vêm de data/dados.js).
export default function Apresentacao({ nome, papel, resumo, foto }) {
  return (
    <section className="apresentacao" aria-labelledby="titulo-apresentacao">
      <TrilhasDecorativas />

      <div className="container apresentacao__grade">
        <div className="apresentacao__texto">
          <h1 id="titulo-apresentacao" className="apresentacao__nome">
            {nome}
          </h1>
          <p className="apresentacao__papel">{papel}</p>
          <p className="apresentacao__resumo">{resumo}</p>

          <div className="apresentacao__acoes">
            <Link to="/projetos" className="botao botao--primario">
              Ver projetos
            </Link>
            <Link to="/contato" className="botao botao--secundario">
              Entrar em contato
            </Link>
          </div>
        </div>

        <FotoChip foto={foto} alt={`Foto de ${nome}`} />
      </div>
    </section>
  );
}
