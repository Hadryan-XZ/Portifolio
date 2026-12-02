export default function Footer({ nome }) {
  const ano = new Date().getFullYear();

  return (
    <footer className="rodape">
      <div className="container rodape__interno">
        <p>
          © {ano} {nome}
        </p>
        <p>Feito com React e Vite.</p>
      </div>
    </footer>
  );
}
