import { useState } from 'react';

const CAMPOS_VAZIOS = { nome: '', email: '', mensagem: '' };

// Formulário de contato. Como o site não tem servidor, ao enviar ele abre o
// app de e-mail da pessoa com a mensagem pronta.
// Props: emailDestino (para onde a mensagem será enviada).
export default function FormularioContato({ emailDestino }) {
  // Estado 1: o que a pessoa digitou em cada campo (um objeto com os três campos).
  const [campos, setCampos] = useState(CAMPOS_VAZIOS);
  // Estado 2: se a mensagem já foi preparada (controla o aviso na tela).
  const [preparada, setPreparada] = useState(false);

  // Um único handler serve para os três campos: o "name" do campo diz qual atualizar.
  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setCampos((anteriores) => ({ ...anteriores, [name]: value }));
    setPreparada(false);
  }

  function enviar(evento) {
    evento.preventDefault(); // evita recarregar a página

    const assunto = `Contato pelo portfólio: ${campos.nome}`;
    const corpo = `${campos.mensagem}\n\nDe: ${campos.nome} (${campos.email})`;

    window.location.href =
      `mailto:${emailDestino}` +
      `?subject=${encodeURIComponent(assunto)}` +
      `&body=${encodeURIComponent(corpo)}`;

    setPreparada(true);
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <div className="campo">
        <label htmlFor="campo-nome">Seu nome</label>
        <input
          id="campo-nome"
          name="nome"
          type="text"
          autoComplete="name"
          required
          value={campos.nome}
          onChange={atualizarCampo}
        />
      </div>

      <div className="campo">
        <label htmlFor="campo-email">Seu e-mail</label>
        <input
          id="campo-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={campos.email}
          onChange={atualizarCampo}
        />
      </div>

      <div className="campo">
        <label htmlFor="campo-mensagem">Mensagem</label>
        <textarea
          id="campo-mensagem"
          name="mensagem"
          required
          value={campos.mensagem}
          onChange={atualizarCampo}
        />
      </div>

      <button type="submit" className="botao botao--primario">
        Abrir no e-mail
      </button>

      <div role="status">
        {preparada && (
          <p className="formulario__retorno">
            A mensagem está pronta no seu app de e-mail. Falta só enviar por lá.
          </p>
        )}
      </div>
    </form>
  );
}
