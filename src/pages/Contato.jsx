import FormularioContato from '../components/FormularioContato.jsx';
import { contato } from '../data/dados.js';
import { useTituloDaPagina } from '../hooks/useTituloDaPagina.js';

export default function Contato() {
  useTituloDaPagina('Contato | Portfólio');

  return (
    <>
      <div className="container pagina-topo">
        <h1>Contato</h1>
        <p>Escreva uma mensagem pelo formulário ou use um dos links abaixo.</p>
      </div>

      <div className="container contato">
        <ul className="contatos" aria-label="Outras formas de contato">
          <li>
            <span className="contatos__rotulo">E-mail</span>
            <a href={`mailto:${contato.email}`}>{contato.email}</a>
          </li>
          <li>
            <span className="contatos__rotulo">GitHub</span>
            <a href={contato.github} target="_blank" rel="noreferrer">
              {contato.github.replace('https://', '')}
            </a>
          </li>
          <li>
            <span className="contatos__rotulo">LinkedIn</span>
            <a href={contato.linkedin} target="_blank" rel="noreferrer">
              {contato.linkedin.replace('https://www.', '')}
            </a>
          </li>
        </ul>

        <FormularioContato emailDestino={contato.email} />
      </div>
    </>
  );
}
