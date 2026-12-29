// Todo o conteúdo do site fica aqui. Para publicar um projeto novo,
// coloque o print em public/projetos/ e adicione um item em `projects`.

export const profile = {
  name: 'Adilson',
  role: 'Analista de sistemas full-stack',
  intro:
    'Há 5 anos construo e mantenho sistemas, incluindo projetos complexos para terminal portuário.',
  about: [
    'Tenho 29 anos e trabalho com desenvolvimento de ponta a ponta, da interface ao servidor.',
    'Boa parte da minha experiência vem de sistemas para terminal portuário, em projetos de alta complexidade. Também atendo projetos freelance menores.',
  ],
  github: 'https://github.com/adilsonmd',
  linkedin: '', // aparece no rodapé quando preenchido
  email: '', // aparece no rodapé quando preenchido
}

export const experience = [
  {
    title: 'Projeto do zero',
    text: 'Implementação de sistema novo, desde o início do projeto.',
  },
  {
    title: 'Sustentação',
    text: 'Manutenção e correção de sistemas que já estão em uso.',
  },
  {
    title: 'Freelance',
    text: 'Projetos menores, feitos por conta própria.',
  },
]

export const projects = [
  {
    id: 'gamelog',
    name: 'GameLog',
    summary:
      'Meu gerenciador de backlog de jogos: o que já comprei, o que está na lista de desejos, o que estou jogando e o que já terminei.',
    stack: ['Vue 3', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Docker'],
    image: {
      src: '/projetos/gamelog.webp',
      alt: 'Tela de lista de desejos do GameLog, com capas de jogos em uma grade de três colunas',
      width: 1920,
      height: 911,
    },
    url: 'https://games.athomushub.com.br',
    code: [
      { label: 'Código do app', href: 'https://github.com/adilsonmd/games-backlog-app' },
      { label: 'Código da API', href: 'https://github.com/adilsonmd/games-backlog-api' },
    ],
    note: 'O acesso ao sistema exige login.',
    details: [
      {
        title: 'O que faz',
        items: [
          'Organiza jogos em biblioteca, coleções e lista de desejos',
          'Acompanha o andamento: jogando, finalizado ou cancelado',
          'Busca capas, imagens e data de lançamento na base da IGDB',
        ],
      },
      {
        title: 'Como foi construído',
        items: [
          'Interface em Vue 3 com Vite e Tailwind CSS',
          'API em Node.js com Express, autenticação JWT e MongoDB Atlas',
          'Integrações com IGDB, PSN e Steam',
          'Contêineres Docker em um servidor Linux na Oracle Cloud, atrás do Nginx Proxy Manager',
        ],
      },
    ],
  },
  {
    id: 'storybook',
    name: 'StoryBook',
    summary:
      'Um arquivo de histórias em grafo: registro acontecimentos, personagens e locais e vejo como tudo se conecta.',
    stack: ['JavaScript', 'Node.js', 'SQLite', 'HTML5 Canvas', 'Docker'],
    image: {
      src: '/projetos/storybook-biblioteca.webp',
      alt: 'Biblioteca do StoryBook, com dois volumes e a contagem de acontecimentos, personagens, locais e conexões de cada um',
      width: 1090,
      height: 837,
    },
    url: 'https://storybook.athomushub.com.br',
    note: 'O acesso ao sistema exige login.',
    code: [{ label: 'Ver código', href: 'https://github.com/adilsonmd/storybook' }],
    details: [
      {
        title: 'O que faz',
        items: [
          'Mostra a história em um grafo interativo, com zoom, filtros e nós que podem ser arrastados',
          'Ordena os acontecimentos em uma linha do tempo',
          'Reúne personagens, locais e acontecimentos em um catálogo com busca',
          'Importa e exporta cada história em JSON, em um formato legível por pessoas e por IAs',
        ],
      },
      {
        title: 'Como foi construído',
        items: [
          'Servidor e API REST em Node.js, sem dependências externas',
          'Dados em SQLite, espelhados em arquivos JSON',
          'Motor do grafo próprio, desenhado em HTML5 Canvas',
          'Contêiner Docker enxuto, com memória limitada para caber em um servidor pequeno',
        ],
      },
    ],
  },
]
