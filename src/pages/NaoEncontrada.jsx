import { Link } from 'react-router-dom';

import { useTituloDaPagina } from '../hooks/useTituloDaPagina.js';

// Aparece quando o endereço não existe (rota "*").
export default function NaoEncontrada() {
  useTituloDaPagina('Página não encontrada | Portfólio');

  return (
    <div className="container pagina-topo pagina-erro">
      <h1>Página não encontrada</h1>
      <p>O endereço que você abriu não existe neste site. Volte para a página inicial.</p>
      <Link to="/" className="botao botao--primario">
        Ir para o início
      </Link>
    </div>
  );
}
