// Todo o conteúdo do site fica aqui. Edite à vontade — os componentes só leem deste arquivo.
import type { Localized } from './i18n';

export const profile = {
  name: 'Mateus',
  role: { pt: 'Desenvolvedor de Software', en: 'Software Developer' } as Localized,
  tagline: {
    pt: 'Seu projeto a um voo de distância.',
    en: 'Your project is just a flight away.',
  } as Localized,
  bio: {
   } as Localized,
  // Cartão de embarque: código de 3 letras + nome por extenso
  from: { code: 'BRA', name: { pt: 'Brasil', en: 'Brazil' } as Localized },
  to: { code: 'WWW', name: { pt: 'Remoto', en: 'Remote' } as Localized },
  // Canhoto do cartão: o que um RH ou cliente quer saber de cara. TODO: ajuste os valores.
  // Cada item de `lines` vira uma linha. Use texto simples quando não precisar traduzir
  // (ex.: nome de certificação) ou { pt, en } quando precisar.
  details: [
    {
      label: { pt: 'Idiomas', en: 'Languages' },
      lines: [
        { pt: 'Português · nativo', en: 'Portuguese · native' },
        { pt: 'Inglês · avançado', en: 'English · advanced' },
        { pt: 'Espanhol · básico', en: 'Spanish · basic' },
      ],
    },
    {
      label: { pt: 'Experiência', en: 'Experience' },
      lines: [{ pt: '6 anos', en: '6 years' }],
    },
    {
      label: { pt: 'Formação', en: 'Education' },
      lines: [
        {
          pt: 'Pós em Engenharia de Software · PUC-Rio',
          en: 'Postgrad in Software Engineering · PUC-Rio',
        },
      ],
    },
    {
      label: { pt: 'Certificações', en: 'Certifications' },
      lines: [
        { pt: 'AWS Developer Associate', en: 'AWS Developer Associate' },
        { pt: 'Game Design - SENAC', en: 'Game Design - SENAC' },
      ], // TODO
    },
  ] as { label: Localized; lines: (string | Localized)[] }[],
  // Coloque seu currículo em public/cv.pdf e troque para `${import.meta.env.BASE_URL}cv.pdf`.
  // Enquanto estiver vazio, o botão "Baixar currículo" não aparece.
  cv: '',
  skills: ['C#','.NET','Flutter','React','Unity','AWS', 'TypeScript', 'JavaScript', 'Node.js', 'HTML/CSS', 'Git', 'Docker', 'SQL'],
  email: 'birdworkssoftware@gmail.com',
};

// Imagens dos projetos ficam em public/projetos/. Use img('arquivo.webp') pra montar o caminho.
const img = (file: string) => `${import.meta.env.BASE_URL}projetos/${file}`;

/**
 * Blocos da página do voo, mostrados na ordem em que aparecem:
 * - heading: título de seção, numerado sozinho (01, 02...)
 * - text: um parágrafo
 * - image: uma imagem larga, com legenda opcional
 * - split: imagem e texto lado a lado; reverse: true troca os lados
 * - gallery: várias imagens lado a lado; phones: true mostra cada uma numa moldura de celular
 * - link: um botão para fora (loja, vídeo, artigo...)
 */
export type Block =
  | { type: 'heading'; title: Localized }
  | { type: 'text'; text: Localized }
  | { type: 'image'; src: string; caption?: Localized }
  | { type: 'split'; src: string; caption?: Localized; text: Localized; reverse?: boolean }
  | { type: 'gallery'; images: { src: string; caption?: Localized }[]; phones?: boolean }
  | { type: 'link'; label: Localized; url: string };

// Etiquetas de tipo: aparecem no painel, na janelinha e na página do voo. Adicione outras à vontade.
export const projectKinds = {
  projeto: { pt: 'Projeto', en: 'Project' },
  contribuicao: { pt: 'Contribuição', en: 'Contribution' },
} satisfies Record<string, Localized>;

export type ProjectKind = keyof typeof projectKinds;

export type Project = {
  code: string; // número do voo
  name: string;
  kind: ProjectKind; // etiqueta: 'projeto', 'contribuicao'...
  year: string; // ano em que o projeto "pousou" (foi concluído)
  summary: Localized; // uma frase: aparece na janelinha e no topo da página do voo
  cover: string; // imagem de capa (paisagem, ~1200x800)
  stack: string[];
  repo?: string;
  repoLabel?: Localized; // texto do botão do código (padrão: "Código")
  live?: string;
  liveLabel?: Localized; // texto do botão do site (padrão: "Ver ao vivo")
  facts?: { label: Localized; value: string | Localized }[]; // ficha do voo, abaixo do título
  body: Block[];
};

export const projects: Project[] = [
  {
    code: 'BW-101',
    name: 'LuscaFusca',
    kind: 'projeto',
    year: '2026',
    summary: {
      pt: 'Um mapa-múndi desenhado como folha de caderno, onde cada post de um criador com 210 mil seguidores vira um pin.',
      en: 'A world map drawn like a notebook page, where every post from a creator with 210k followers becomes a pin.',
    },
    cover: img('lusca-desk-mapa.webp'),
    stack: ['React', 'TypeScript', 'MapLibre', 'PHP', 'MySQL'],
    live: 'https://luscafusca.com.br',
    liveLabel: { pt: 'Visitar luscafusca.com.br', en: 'Visit luscafusca.com.br' },
    facts: [
      { label: { pt: 'Cliente', en: 'Client' }, value: 'Lusca Fusca' },
      {
        label: { pt: 'Entrega', en: 'Scope' },
        value: { pt: 'Design, front, back e painel', en: 'Design, front, back and dashboard' },
      },
    ],
    body: [
      { type: 'heading', title: { pt: 'O desafio', en: 'The challenge' } },
      {
        type: 'text',
        text: {
          pt: 'O Lusca Fusca fala de arquitetura para mais de 210 mil seguidores, com posts sobre lugares do mundo inteiro. A ideia era juntar tudo num mapa: cada post vira um pin, e quem chega pelo Instagram pode explorar o conteúdo por lugar.',
          en: 'Lusca Fusca talks about architecture to more than 210k followers, posting about places all over the world. The idea was to gather everything on a map: each post becomes a pin, and people coming from Instagram can explore the content by place.',
        },
      },
      {
        type: 'image',
        src: img('lusca-desk-zoom.webp'),
        caption: {
          pt: 'De perto: ruas, rios e bairros em papel e nanquim. O post abre ao lado, sem tirar o mapa da tela.',
          en: 'Up close: streets, rivers and neighborhoods in paper and ink. The post opens alongside, without hiding the map.',
        },
      },
      { type: 'heading', title: { pt: 'Responsividade', en: 'Responsiveness' } },
      {
        type: 'gallery',
        phones: true,
        images: [
          { src: img('lusca-cel-mapa.webp'), caption: { pt: 'Mapa', en: 'Map' } },
          { src: img('lusca-cel-post.webp'), caption: { pt: 'Post', en: 'Post' } },
          { src: img('lusca-cel-eventos.webp'), caption: { pt: 'Eventos', en: 'Events' } },
        ],
      },
      { type: 'heading', title: { pt: 'Folhas sobre o mapa', en: 'Sheets over the map' } },
      {
        type: 'split',
        src: img('lusca-desk-materias.webp'),
        text: {
          pt: 'Matérias e Eventos sobem como uma folha por cima do mapa, que continua visível em volta. A pessoa nunca se sente fora do site, e o Esc ou um clique fora fecham a folha.',
          en: 'Articles and Events slide up as a sheet over the map, which stays visible around it. Visitors never feel they left the site, and Esc or a click outside closes the sheet.',
        },
      },
      { type: 'heading', title: { pt: 'Bastidores', en: 'Behind the scenes' } },
      {
        type: 'split',
        reverse: true,
        src: img('lusca-desk-admin.webp'),
        text: {
          pt: 'Um painel com a mesma cara do site, para o cliente publicar posts, eventos e matérias sozinho. A foto aparece recortada como vai ficar no site, e a data decide sozinha se o evento é o próximo.',
          en: 'A dashboard with the same look as the site, so the client publishes posts, events and articles on their own. Photos show cropped as they will appear, and the date alone decides whether an event is the next one.',
        },
      },
    ],
  },
  {
    code: 'BW-201',
    name: 'WoWAnalyzer',
    kind: 'contribuicao',
    year: '2026',
    summary: {
      pt: 'Atualizei a análise da especialização Assassinato para a expansão Midnight numa ferramenta open source que ajuda jogadores de World of Warcraft a melhorar o desempenho.',
      en: 'I updated the Assassination spec analysis for the Midnight expansion in an open source tool that helps World of Warcraft players improve their performance.',
    },
    cover: img('wow-capa.webp'),
    stack: ['TypeScript', 'React'],
    repo: 'https://github.com/WoWAnalyzer/WoWAnalyzer/pull/7797',
    repoLabel: { pt: 'Ver pull request', en: 'View pull request' },
    live: 'https://wowanalyzer.com',
    liveLabel: { pt: 'Visitar wowanalyzer.com', en: 'Visit wowanalyzer.com' },
    facts: [
      { label: { pt: 'Projeto', en: 'Project' }, value: { pt: 'Open source · 600+ estrelas', en: 'Open source · 600+ stars' } },
      { label: { pt: 'Status', en: 'Status' }, value: { pt: 'Mesclado em abril de 2026', en: 'Merged in April 2026' } },
    ],
    body: [
      { type: 'heading', title: { pt: 'Open source', en: 'Open source' } },
      {
        type: 'text',
        text: {
          pt: 'O WoWAnalyzer é um projeto open source mantido pela comunidade, com mais de 600 estrelas no GitHub. Ele lê os registros de combate de uma luta e devolve métricas e sugestões para o jogador melhorar. Contribuir com ele é trabalhar num código grande, escrito por muita gente, com revisão antes de qualquer mudança entrar.',
          en: 'WoWAnalyzer is a community-maintained open source project with more than 600 stars on GitHub. It reads the combat logs of a fight and returns metrics and suggestions for players to improve. Contributing means working in a large codebase written by many people, with review before any change goes in.',
        },
      },
      { type: 'heading', title: { pt: 'O código', en: 'The code' } },
      {
        type: 'text',
        text: {
          pt: 'É escrito em TypeScript e React, e a análise de cada classe do jogo é dividida em módulos independentes. Atualizei módulos existentes e escrevi novos seguindo os padrões do projeto, e o pull request foi revisado e mesclado pelos mantenedores.',
          en: 'It is written in TypeScript and React, and the analysis of each game class is split into independent modules. I updated existing modules and wrote new ones following the project conventions, and the pull request was reviewed and merged by the maintainers.',
        },
      },
      {
        type: 'image',
        src: img('wow-garrote.webp'),
        caption: { pt: 'Uma das telas de análise.', en: 'One of the analysis screens.' },
      },
    ],
  },
];

export type Social = {
  label: string;
  handle: string;
  url: string;
  freq: string; // frequência de rádio (decorativa)
};

export const socials: Social[] = [
  { label: 'GitHub', handle: '@Extrasza', url: 'https://github.com/Extrasza', freq: '118.70' },
  { label: 'LinkedIn', handle: 'mateusatilio', url: 'https://www.linkedin.com/in/mateusatilio', freq: '121.50' }, // TODO
  { label: 'Instagram', handle: '@birdworks.studios', url: 'https://www.instagram.com/birdworks.studios', freq: '99.80' }, // TODO
];
