import { Link } from 'react-router-dom';

import Apresentacao from '../components/Apresentacao.jsx';
import Habilidades from '../components/Habilidades.jsx';
import SobreMim from '../components/SobreMim.jsx';
import ProjetoCard from '../components/ProjetoCard.jsx';
import Secao from '../components/Secao.jsx';
import { perfil, categoriasHabilidades, sobreMim, projetos } from '../data/dados.js';
import { useTituloDaPagina } from '../hooks/useTituloDaPagina.js';

// Página inicial: apresentação, habilidades, sobre mim e projetos em destaque.
export default function Home() {
  useTituloDaPagina(`${perfil.nome} | Portfólio`);

  // Na página inicial mostramos só os dois primeiros projetos.
  const destaques = projetos.slice(0, 2);

  return (
    <>
      <Apresentacao
        nome={perfil.nome}
        papel={perfil.papel}
        resumo={perfil.resumo}
        foto={perfil.foto}
      />

      <Secao id="habilidades" titulo="Habilidades">
        <Habilidades categorias={categoriasHabilidades} />
      </Secao>

      <Secao id="sobre" titulo="Sobre mim">
        <SobreMim
          paragrafos={sobreMim.paragrafos}
          interesses={sobreMim.interesses}
          objetivos={sobreMim.objetivos}
        />
      </Secao>

      <Secao id="destaques" titulo="Projetos em destaque">
        <div className="projetos">
          {destaques.map((projeto) => (
            <ProjetoCard key={projeto.id} projeto={projeto} />
          ))}
        </div>
        <div className="secao__rodape">
          <Link to="/projetos" className="botao botao--secundario">
            Ver todos os projetos
          </Link>
        </div>
      </Secao>
    </>
  );
}
