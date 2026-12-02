import { Route, Routes } from 'react-router-dom';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import RolarParaOTopo from './components/RolarParaOTopo.jsx';
import Home from './pages/Home.jsx';
import Projetos from './pages/Projetos.jsx';
import Contato from './pages/Contato.jsx';
import NaoEncontrada from './pages/NaoEncontrada.jsx';
import { perfil } from './data/dados.js';

// App monta a estrutura fixa (cabeçalho e rodapé) e deixa o miolo
// para o React Router escolher a página de acordo com o endereço.
export default function App() {
  return (
    <>
      <a className="pular-para-conteudo" href="#conteudo">
        Pular para o conteúdo
      </a>
      <RolarParaOTopo />
      <Header nome={perfil.nome} />

      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>

      <Footer nome={perfil.nome} />
    </>
  );
}
