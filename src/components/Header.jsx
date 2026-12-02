import { Link, NavLink } from 'react-router-dom';

// Lista dos links do menu. Para criar uma nova página, adicione um item aqui
// e uma <Route> correspondente em App.jsx.
const LINKS = [
  { para: '/', texto: 'Início' },
  { para: '/projetos', texto: 'Projetos' },
  { para: '/contato', texto: 'Contato' },
];

// Ícone de chip, usado como marca do site.
function IconeChip() {
  return (
    <svg className="cabecalho__icone" viewBox="0 0 64 64" width="28" height="28" aria-hidden="true">
      <rect x="15" y="15" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="5" />
      <path
        d="M24 6v9M32 6v9M40 6v9M24 49v9M32 49v9M40 49v9M6 24h9M6 32h9M6 40h9M49 24h9M49 32h9M49 40h9"
        stroke="currentColor"
        strokeWidth="5"
        fill="none"
      />
    </svg>
  );
}

// Props: nome (texto). Mostramos só o primeiro nome na marca.
export default function Header({ nome }) {
  const primeiroNome = nome.split(' ')[0];

  return (
    <header className="cabecalho">
      <div className="container cabecalho__interno">
        <Link to="/" className="cabecalho__marca">
          <IconeChip />
          <span>{primeiroNome}</span>
        </Link>

        <nav aria-label="Principal">
          <ul className="cabecalho__lista">
            {LINKS.map((link) => (
              <li key={link.para}>
                {/* NavLink adiciona a classe "active" no link da página atual */}
                <NavLink to={link.para} end className="cabecalho__link">
                  {link.texto}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
