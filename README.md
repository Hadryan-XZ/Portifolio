# Meu portfólio

Portfólio pessoal feito com **React + Vite** e **React Router**. O visual se inspira em uma placa de circuito: fundo verde, detalhes dourados e linhas de trilha.

## Como rodar

Precisa do Node.js 20.19 ou mais novo (ou 22.12+).

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

Para conferir se o projeto compila para publicação:

```bash
npm run build
```

## Como personalizar

Todo o conteúdo fica em **`src/data/dados.js`**: nome, descrição, habilidades, sobre mim, projetos, experiências e contatos. Os textos que estão lá são exemplos, então troque todos pelos seus.

- **Foto:** coloque o arquivo em `public/` (por exemplo, `foto.jpg`) e mude `foto` em `perfil` para `'/foto.jpg'`.
- **Links dos projetos:** preencha `repositorio` e `demo`. Se ficarem vazios (`''`), os botões não aparecem.
- **Cores:** mude as variáveis no começo de `src/styles/base.css`.
- **Nova página:** crie o arquivo em `src/pages/`, adicione uma `<Route>` em `src/App.jsx` e um item em `LINKS` no `Header.jsx`.

## Estrutura

```
src/
  main.jsx               entrada: liga o React e o BrowserRouter
  App.jsx                cabeçalho, rodapé e as rotas
  data/dados.js          todo o conteúdo do site
  hooks/                 useTituloDaPagina (título da aba)
  pages/                 Home, Projetos, Contato, NaoEncontrada
  components/            peças reutilizáveis da interface
  styles/                base.css (variáveis e reset) e componentes.css
```

## Onde cada requisito aparece

| Requisito | Onde ver |
| --- | --- |
| Apresentação (nome, descrição, foto) | `Apresentacao.jsx`, `FotoChip.jsx` |
| Habilidades | `Habilidades.jsx`, `HabilidadeItem.jsx` |
| Sobre mim | `SobreMim.jsx` |
| Projetos e experiências | `ProjetoCard.jsx`, `ListaExperiencias.jsx`, `pages/Projetos.jsx` |
| Componentes reutilizáveis | `Secao.jsx` (usado em todas as seções), `ProjetoCard.jsx` (um por projeto) |
| `props` | `dados.js` entra nas páginas e desce para os componentes, por exemplo `<Apresentacao nome=... />` |
| `useState` | `Habilidades.jsx` (aba ativa), `ProjetoCard.jsx` (detalhes abertos), `FormularioContato.jsx` (campos e aviso) |
| React Router (desafio extra) | `main.jsx`, `App.jsx`, `Header.jsx` (`NavLink`), `pages/` |
| Estilização própria | `src/styles/` |

## Para explicar o código na avaliação

- **Por que um arquivo `dados.js`?** Separa o conteúdo da interface. Os componentes só desenham o que recebem por props, então dá para mudar o texto sem mexer neles.
- **Como a aba de habilidades funciona?** `useState` guarda o `id` da categoria ativa. Ao clicar em uma aba, `setCategoriaAtivaId` muda o estado, o React redesenha o componente e a lista mostra os itens da nova categoria.
- **Por que cada card tem seu próprio estado?** O `useState` está dentro do `ProjetoCard`, então abrir um card não afeta os outros.
- **O que o React Router faz?** O `BrowserRouter` observa o endereço, o `<Routes>` escolhe qual página mostrar e o `NavLink` marca o link da página atual com a classe `active`.
- **Como o formulário funciona sem servidor?** Os campos são controlados pelo estado. Ao enviar, o código monta um link `mailto:` e abre o app de e-mail com a mensagem pronta.
- **Como as trilhas se desenham?** São caminhos SVG com `stroke-dasharray` e uma animação CSS de `stroke-dashoffset`. A animação é desligada quando o sistema pede menos movimento (`prefers-reduced-motion`).

## Publicar no GitHub

1. No GitHub, crie um repositório novo e vazio (sem README e sem `.gitignore`).
2. No terminal, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Portfólio pessoal em React + Vite"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
git push -u origin main
```

3. Copie o link do repositório e envie na publicação do trabalho no grupo AU.
