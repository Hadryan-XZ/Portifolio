import { useState } from 'react';

import HabilidadeItem from './HabilidadeItem.jsx';

// Habilidades organizadas em abas.
// Props: categorias (lista com id, titulo, descricao e itens).
export default function Habilidades({ categorias }) {
  // useState guarda qual categoria está aberta. Começa na primeira da lista.
  // Quando setCategoriaAtivaId é chamado, o React redesenha o componente.
  const [categoriaAtivaId, setCategoriaAtivaId] = useState(categorias[0].id);

  const categoriaAtiva = categorias.find((categoria) => categoria.id === categoriaAtivaId);

  return (
    <div className="habilidades">
      <div className="abas" role="group" aria-label="Categorias de habilidades">
        {categorias.map((categoria) => (
          <button
            key={categoria.id}
            type="button"
            className="aba"
            aria-pressed={categoria.id === categoriaAtivaId}
            onClick={() => setCategoriaAtivaId(categoria.id)}
          >
            {categoria.titulo}
          </button>
        ))}
      </div>

      <div className="habilidades__painel" aria-live="polite">
        <p className="habilidades__descricao">{categoriaAtiva.descricao}</p>
        <ul className="ficha">
          {categoriaAtiva.itens.map((item) => (
            <HabilidadeItem key={item.nome} nome={item.nome} nota={item.nota} nivel={item.nivel} />
          ))}
        </ul>
      </div>
    </div>
  );
}
