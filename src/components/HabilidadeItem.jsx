import { niveis } from '../data/dados.js';

// Uma linha da "ficha técnica" de habilidades.
// Props: nome, nota (explicação curta) e nivel ('uso' ou 'estudando').
export default function HabilidadeItem({ nome, nota, nivel }) {
  return (
    <li className="ficha__linha">
      <span className="ficha__nome">{nome}</span>
      <span className="ficha__nota">{nota}</span>
      <span className={`status status--${nivel}`}>{niveis[nivel]}</span>
    </li>
  );
}
