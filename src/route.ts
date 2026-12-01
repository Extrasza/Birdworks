import { useEffect, useRef, useState } from 'react';

// Rotas por hash (#/voo/BW-101) — funcionam no GitHub Pages sem configuração de servidor.
const FLIGHT_PREFIX = '#/voo/';

export const flightHref = (code: string) => `${FLIGHT_PREFIX}${encodeURIComponent(code)}`;

const readFlight = () =>
  location.hash.startsWith(FLIGHT_PREFIX) ? decodeURIComponent(location.hash.slice(FLIGHT_PREFIX.length)) : null;

// Último voo aberto: ao voltar pro painel, a janelinha mostra ele.
let lastFlight: string | null = readFlight();
export const getLastFlight = () => lastFlight;

// Etapas da cortina, em ordem, com a duração de cada uma (ms):
//   line → a faixa atravessa a tela no meio
//   code → o código do voo é desenhado na faixa (dá tempo de ler)
//   fill → a faixa abre em altura até cobrir tudo
//   hold → tela coberta; aqui a página troca por baixo
//   out  → a cor recolhe pra baixo, descobrindo a página nova
export const WIPE_TIMES = { line: 450, code: 750, fill: 450, hold: 150, out: 800 };
type Phase = keyof typeof WIPE_TIMES;
const PHASES = Object.keys(WIPE_TIMES) as Phase[];

/** Cortina de cor que cobre a tela durante a troca de página. */
export type Wipe = {
  phase: Phase;
  flight: string | null; // pra onde estamos indo (null = painel)
};

// Navegação por link do site (anima) × voltar/avançar do navegador (troca na hora).
// No celular o gesto de voltar já tem animação própria; a cortina por cima ficava duplicada.
let lastLinkClick = 0;
const LINK_WINDOW = 800; // ms entre o clique no link e o hashchange

// Posição da rolagem na página inicial ao sair dela, pra voltar no mesmo lugar pelo navegador.
let homeScroll: number | null = null;
let pendingRestore: number | null = null;
/** Rolagem a restaurar depois de voltar pelo navegador (lida uma vez só). */
export function takeScrollRestore() {
  const y = pendingRestore;
  pendingRestore = null;
  return y;
}

/** Voo aberto na URL (ou null na página inicial) e o estado da cortina de transição. */
export function useFlightRoute() {
  const [flight, setFlight] = useState(readFlight);
  const [wipe, setWipe] = useState<Wipe | null>(null);
  const current = useRef(flight);

  useEffect(() => {
    const timers: number[] = [];
    const clear = () => timers.splice(0).forEach((t) => clearTimeout(t));

    const onChange = () => {
      const next = readFlight();
      if (next === current.current) return; // ex.: #whoami → #projects, mesma página
      const leavingHome = current.current === null;
      current.current = next;
      if (next) lastFlight = next;
      if (leavingHome) homeScroll = window.scrollY;

      clear();
      const fromLink = performance.now() - lastLinkClick < LINK_WINDOW;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!fromLink || reduced) {
        // Voltar/avançar do navegador: troca direto e devolve a rolagem de onde a pessoa estava.
        if (!fromLink && next === null) pendingRestore = homeScroll;
        setFlight(next);
        setWipe(null);
        return;
      }

      // Agenda cada etapa no fim da anterior; a página troca quando começa o "out".
      setWipe({ phase: 'line', flight: next });
      let at = 0;
      PHASES.forEach((phase, i) => {
        at += WIPE_TIMES[phase];
        const nextPhase = PHASES[i + 1];
        timers.push(
          window.setTimeout(() => {
            if (nextPhase === 'out') setFlight(next);
            setWipe((w) => (w && nextPhase ? { ...w, phase: nextPhase } : null));
          }, at),
        );
      });
    };

    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href^="#"]')) lastLinkClick = performance.now();
    };

    document.addEventListener('click', onClick, true);
    window.addEventListener('hashchange', onChange);
    return () => {
      clear();
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('hashchange', onChange);
    };
  }, []);

  return { flight, wipe };
}
