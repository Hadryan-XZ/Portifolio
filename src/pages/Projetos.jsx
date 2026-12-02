import ProjetoCard from '../components/ProjetoCard.jsx';
import ListaExperiencias from '../components/ListaExperiencias.jsx';
import Secao from '../components/Secao.jsx';
import { projetos, experiencias } from '../data/dados.js';
import { useTituloDaPagina } from '../hooks/useTituloDaPagina.js';

// Página com todos os projetos e as experiências.
export default function Projetos() {
  useTituloDaPagina('Projetos e experiências | Portfólio');

  return (
    <>
      <div className="container pagina-topo">
        <h1>Projetos e experiências</h1>
        <p>O que já construí e onde estou aprendendo na prática.</p>
      </div>

      <Secao id="projetos" titulo="Projetos">
        <div className="projetos">
          {projetos.map((projeto) => (
            <ProjetoCard key={projeto.id} projeto={projeto} />
          ))}
        </div>
      </Secao>

      <Secao id="experiencias" titulo="Experiências">
        <ListaExperiencias experiencias={experiencias} />
      </Secao>
    </>
  );
}
