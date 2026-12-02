// ============================================================
//  dados.js: TODO o conteúdo do portfólio fica neste arquivo.
//
//  Para personalizar, é só trocar os textos abaixo.
//  Os componentes recebem esses dados por props, então não é
//  preciso mexer no restante do código para mudar o conteúdo.
//
//  Tudo o que está aqui é um exemplo. Troque pelos seus dados.
// ============================================================

// ----- Apresentação pessoal -----
export const perfil = {
  nome: 'Hadryan Rogerio Borges Fracalossi',
  papel: 'Estudante de Analise e desenvolvimento de sistema e estagiário em hardware da rede municipal da educação de São Jose do Rio Preto',
  resumo:
    'Aprendo a construir interfaces com React e a diagnosticar defeitos na bancada. Gosto de entender como as coisas funcionam por dentro, seja um componente na tela ou na placa-mãe.',
  // Para usar sua foto: coloque o arquivo na pasta "public" (por exemplo, foto.jpg)
  // e troque o valor abaixo por '/foto.jpg'.
  foto: '/Foto de perfil.jpeg',
}; ''

// ----- Habilidades -----
// nivel: 'uso' (uso no dia a dia) ou 'estudando'
export const niveis = {
  uso: 'No dia a dia',
  estudando: 'Estudando',
}; 

export const categoriasHabilidades = [
  {
    id: 'front-end',
    titulo: 'Front-end',
    descricao: 'O que estudo nas aulas e uso para montar as páginas.',
    itens: [
      { nome: 'HTML', nota: 'Estrutura semântica de páginas', nivel: 'uso' },
      { nome: 'CSS', nota: 'Layout com flexbox, grid e variáveis', nivel: 'uso' },
      { nome: 'JavaScript', nota: 'Funções, arrays e manipulação de dados', nivel: 'uso' },
      { nome: 'React', nota: 'Componentes, props e useState', nivel: 'estudando' },
      { nome: 'React Router', nota: 'Páginas e rotas na mesma aplicação', nivel: 'estudando' },
    ],
  },
  {
    id: 'ferramentas',
    titulo: 'Ferramentas',
    descricao: 'O que uso para escrever, organizar e publicar o código.',
    itens: [
      { nome: 'VS Code', nota: 'Editor de código', nivel: 'uso' },
      { nome: 'Git e GitHub', nota: 'Controle de versões e publicação', nivel: 'estudando' },
      { nome: 'Vite', nota: 'Servidor de desenvolvimento e build', nivel: 'uso' },
      { nome: 'npm', nota: 'Instalação e gerenciamento de pacotes', nivel: 'uso' },
    ],
  },
  {
    id: 'hardware',
    titulo: 'Hardware',
    descricao: 'O que faço na bancada de manutenção.',
    itens: [
      { nome: 'Diagnóstico', nota: 'Testes de fonte, BIOS e estresse de hardware', nivel: 'uso' },
      { nome: 'Montagem e desmontagem', nota: 'Notebooks, CPU e Chromebook de várias marcas', nivel: 'uso' },
      { nome: 'Troca de componentes', nota: 'Teclado, tela, touchpad, SSD e memória', nivel: 'uso' },
      { nome: 'Sistema operacional', nota: 'Instalação, drivers e configuração', nivel: 'uso' },
    ],
  },
];

// ----- Sobre mim -----
export const sobreMim = {
  paragrafos: [
    'Estudante de Analise e desenvolvimento de sistema e estagiário em hardware da rede municipal da educação de São Jose do Rio Preto. No estágio, descubro o que causa o defeito e devolvo o equipamento funcionando. Nos estudos, aprendo a escrever o código que aparece na tela.',
    'Este portfólio junta os dois lados: foi feito com React e Vite, e o visual se inspira em uma placa de circuito.',
  ],
  interesses: [
    'Desenvolvimento de interfaces com React',
    'Hardware, diagnóstico e reparo de Hardware',
    'Aprender fazendo projetos pequenos e completos',
  ],
  objetivos: [
    'Publicar projetos completos no GitHub',
    'Conseguir uma vaga de desenvolvedor júnior',
    'Unir conhecimento de hardware e de software',
  ],
};

// ----- Projetos -----
// status: 'Concluído', 'Em andamento' ou o que fizer sentido.
// repositorio e demo: cole o link do GitHub e do projeto online.
// Se deixar vazio (''), o botão correspondente não aparece.
export const projetos = [
  {
    id: 'portfolio',
    titulo: 'Meu portfólio',
    status: 'Concluído',
    resumo:
      'Este site: uma página pessoal com várias rotas, feita para praticar componentes, props e estado.',
    tecnologias: ['React', 'Vite', 'React Router', 'CSS'],
    detalhes: [
      'Todo o conteúdo fica em um único arquivo, e os componentes recebem os dados por props.',
      'As habilidades usam useState para trocar de categoria sem recarregar a página.',
      'Cada card de projeto controla sozinho se mostra ou esconde os detalhes.',
    ],
    repositorio: '',
    demo: '',
  },
  {
    id: 'lista-de-tarefas',
    titulo: 'Lista de tarefas',
    status: 'Exemplo',
    resumo:
      'Exemplo de projeto: adicionar, concluir e remover tarefas.',
    tecnologias: ['React', 'useState'],
    detalhes: [
      'Guarda a lista de tarefas em um estado do React.',
      'Mostra quantas tarefas ainda faltam concluir.',
    ],
    repositorio: '',
    demo: '',
  },
  {
    id: 'ordens-de-servico',
    titulo: 'Controle de ordens de serviço',
    status: 'Exemplo',
    resumo:
      'Exemplo de projeto: cadastrar equipamentos que chegam para reparo e acompanhar o andamento de cada um.',
    tecnologias: ['React', 'React Router', 'CSS'],
    detalhes: [
      'Uma página para cadastrar o equipamento e o defeito relatado.',
      'Uma página com a lista de ordens e o status de cada uma.',
    ],
    repositorio: '',
    demo: '',
  },
];

// ----- Experiências -----
export const experiencias = [
  {
    cargo: 'Estagiário em hardware da rede municipal da educação de São Jose do Rio Preto',
    local: 'Prefeitura municipal da educação',
    periodo: '26/11/2026 - 21/12/2027',
    descricao:
      'Diagnóstico de defeitos, troca de componentes e testes finais antes de entregar o equipamento.',
  },
  {
    cargo: 'Analise e desenvolvimento de sistnemas',
    local: 'Unilago',
    periodo: '3/5',
    descricao:
      'Estudo de HTML, CSS, JavaScript, redes, python e React, com um projeto prático a cada módulo.',
  },
];

// ----- Contato -----
export const contato = {
  email: 'Hadryanborges@gmail.com',
  github: 'https://github.com/Hadryan-XZ',
  linkedin: 'https://www.linkedin.com/in/hadryan-rogerio-5b5543353/',
};
