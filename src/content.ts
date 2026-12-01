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
  skills: ['C#','.NET','Flutter','React','AWS', 'TypeScript', 'JavaScript', 'Node.js', 'HTML/CSS', 'Git'],
  email: 'birdworkssoftware@gmail.com', // TODO
};

// Imagens dos projetos ficam em public/projetos/. Use img('arquivo.webp') pra montar o caminho.
const img = (file: string) => `${import.meta.env.BASE_URL}projetos/${file}`;

/**
 * Blocos da página do voo, mostrados na ordem em que aparecem:
 * - text: um parágrafo
 * - image: uma imagem larga, com legenda opcional
 * - gallery: várias imagens lado a lado (bom pra prints de celular)
 * - link: um botão para fora (loja, vídeo, artigo...)
 */
export type Block =
  | { type: 'text'; text: Localized }
  | { type: 'image'; src: string; caption?: Localized }
  | { type: 'gallery'; images: { src: string; caption?: Localized }[] }
  | { type: 'link'; label: Localized; url: string };

export type Project = {
  code: string; // número do voo
  name: string;
  year: string; // ano em que o projeto "pousou" (foi concluído)
  summary: Localized; // uma frase: aparece na janelinha e no topo da página do voo
  cover: string; // imagem de capa (paisagem, ~1200x800)
  stack: string[];
  repo?: string;
  live?: string;
  body: Block[];
};

export const projects: Project[] = [
  {
    code: 'BW-101',
    name: 'Birdworks',
    year: '2026',
    summary: {
      pt: 'Este portfolio: tema de aviação, modo dia/noite e PT/EN.',
      en: 'This portfolio: aviation theme, day/night mode and PT/EN.',
    },
    cover: img('bw-101-capa.webp'),
    stack: ['React', 'TypeScript', 'Vite'],
    repo: 'https://github.com/Extrasza/Birdworks',
    live: 'https://extrasza.github.io/Birdworks/',
    body: [
      {
        type: 'text',
        text: {
          pt: 'Texto de exemplo. Conte aqui o que o projeto é, qual problema resolve e como você chegou na solução.',
          en: 'Sample text. Tell what the project is, what problem it solves and how you got to the solution.',
        },
      },
      {
        type: 'image',
        src: img('bw-101-noite.webp'),
        caption: { pt: 'Modo noite.', en: 'Night mode.' },
      },
      {
        type: 'text',
        text: {
          pt: 'Outro parágrafo, se precisar. Pode alternar texto e imagem à vontade.',
          en: 'Another paragraph if you need it. Mix text and images freely.',
        },
      },
      {
        type: 'gallery',
        images: [
          { src: img('bw-101-celular.webp'), caption: { pt: 'Celular, dia.', en: 'Mobile, day.' } },
          { src: img('bw-101-celular-noite.webp'), caption: { pt: 'Celular, noite.', en: 'Mobile, night.' } },
        ],
      },
      {
        type: 'link',
        label: { pt: 'Ler sobre o processo', en: 'Read about the process' },
        url: 'https://github.com/Extrasza/Birdworks',
      },
    ],
  },
  {
    code: 'BW-202',
    name: 'Projeto Exemplo',
    year: '2025',
    summary: {
      pt: 'Uma frase sobre o projeto: o que é e pra quem.',
      en: 'One sentence about the project: what it is and who it is for.',
    },
    cover: img('bw-202-capa.webp'),
    stack: ['Flutter', 'AWS'],
    body: [
      {
        type: 'text',
        text: {
          pt: 'Descrição do projeto: qual problema resolve e o que você aprendeu fazendo.',
          en: 'Project description: what problem it solves and what you learned building it.',
        },
      },
    ],
  },
  {
    code: 'BW-303',
    name: 'Outro Projeto',
    year: '2024',
    summary: {
      pt: 'Um jogo, um site pra um amigo... tudo que pousou conta.',
      en: 'A game, a site for a friend... everything that landed counts.',
    },
    cover: img('bw-303-capa.webp'),
    stack: ['C#', '.NET'],
    body: [
      {
        type: 'text',
        text: {
          pt: 'Um projeto antigo ou concluído também conta. Mostre a evolução.',
          en: 'Older or finished projects count too. Show your progress.',
        },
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
