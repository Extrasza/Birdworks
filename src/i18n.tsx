import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'pt' | 'en';
export type Localized = Record<Lang, string>;

const ui = {
  'nav.whoami': { pt: 'whoami', en: 'whoami' },
  'nav.projects': { pt: 'projetos', en: 'projects' },
  'nav.contact': { pt: 'contato', en: 'contact' },
  'toggle.lang': { pt: 'Idioma', en: 'Language' },
  'toggle.toDark': { pt: 'Ativar modo noite', en: 'Switch to night mode' },
  'toggle.toLight': { pt: 'Ativar modo dia', en: 'Switch to day mode' },

  'hero.kicker': { pt: 'Voo BW-001 · Portão 7 · Embarque imediato', en: 'Flight BW-001 · Gate 7 · Now boarding' },
  'hero.title': { pt: 'Bem-vindo a bordo.', en: 'Welcome aboard.' },
  'hero.cta1': { pt: 'Fazer check-in', en: 'Check in' },
  'hero.cta2': { pt: 'Ver destinos', en: 'See destinations' },
  'hero.scroll': { pt: 'Role para decolar', en: 'Scroll to take off' },

  'whoami.title': { pt: 'Cartão de embarque', en: 'Boarding pass' },
  'whoami.airline': { pt: 'BIRDWORKS LINHAS AÉREAS', en: 'BIRDWORKS AIRLINES' },
  'whoami.passenger': { pt: 'Passageiro', en: 'Passenger' },
  'whoami.from': { pt: 'De', en: 'From' },
  'whoami.to': { pt: 'Para', en: 'To' },
  'whoami.baggage': { pt: 'Bagagem de mão', en: 'Carry-on' },
  'whoami.cv': { pt: 'Baixar currículo', en: 'Download résumé' },

  'projects.title': { pt: 'Painel de partidas', en: 'Departures' },
  'projects.subtitle': {
    pt: 'Projetos que já pousaram. Escolha um voo para embarcar.',
    en: 'Projects that have landed. Pick a flight to board.',
  },
  'projects.board': { pt: 'PARTIDAS', en: 'DEPARTURES' },
  'projects.col.flight': { pt: 'Voo', en: 'Flight' },
  'projects.col.dest': { pt: 'Destino', en: 'Destination' },
  'projects.col.stack': { pt: 'Stack', en: 'Stack' },
  'projects.col.year': { pt: 'Ano', en: 'Year' },
  'projects.code': { pt: 'Código', en: 'Source' },
  'projects.live': { pt: 'Ver ao vivo', en: 'Live demo' },
  'projects.view': { pt: 'Embarcar', en: 'Board' },
  'projects.hint': { pt: 'Passe o mouse num voo · clique para embarcar', en: 'Hover a flight · click to board' },
  'projects.window': { pt: 'Vista da janela', en: 'Window view' },

  'flight.back': { pt: 'Voltar ao painel', en: 'Back to departures' },
  'flight.flight': { pt: 'Voo', en: 'Flight' },
  'flight.landed': { pt: 'Pousou em', en: 'Landed in' },
  'flight.next': { pt: 'Próximo voo', en: 'Next flight' },
  'flight.notFound': { pt: 'Esse voo não existe (ou foi cancelado).', en: 'This flight does not exist (or was cancelled).' },

  'contact.title': { pt: 'Torre de controle', en: 'Control tower' },
  'contact.subtitle': {
    pt: 'Sintonize uma frequência e me chame no rádio.',
    en: 'Tune into a frequency and radio in.',
  },
  'contact.primary': { pt: 'Frequência principal', en: 'Primary frequency' },
  'contact.send': { pt: 'Enviar e-mail', en: 'Send email' },
  'contact.copy': { pt: 'Copiar', en: 'Copy' },
  'contact.copied': { pt: 'Copiado!', en: 'Copied!' },

  'footer.thanks': { pt: 'Obrigado por voar com a Birdworks.', en: 'Thanks for flying Birdworks.' },
  'footer.top': { pt: 'Voltar ao topo', en: 'Back to top' },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof ui;

type I18n = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: UiKey) => string;
  l: (value: Localized) => string;
};

const I18nContext = createContext<I18n | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('bw-lang');
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    /* sem storage: segue o navegador */
  }
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('bw-lang', next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<I18n>(
    () => ({ lang, setLang, t: (key) => ui[key][lang], l: (v) => v[lang] }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n precisa estar dentro de <I18nProvider>');
  return ctx;
}
