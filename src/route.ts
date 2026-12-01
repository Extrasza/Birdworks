import { useEffect, useRef, useState } from 'react';

const FLIGHT_PREFIX = '#/voo/';

export const flightHref = (code: string) => `${FLIGHT_PREFIX}${encodeURIComponent(code)}`;

const readFlight = () =>
  location.hash.startsWith(FLIGHT_PREFIX) ? decodeURIComponent(location.hash.slice(FLIGHT_PREFIX.length)) : null;

let lastFlight: string | null = readFlight();
export const getLastFlight = () => lastFlight;

// Duração de cada etapa da transição, em ms.
export const WIPE_TIMES = { line: 450, code: 750, fill: 450, hold: 150, out: 800 };
type Phase = keyof typeof WIPE_TIMES;
const PHASES = Object.keys(WIPE_TIMES) as Phase[];

export type Wipe = {
  phase: Phase;
  flight: string | null;
};

let lastLinkClick = 0;
const LINK_WINDOW = 800;

let homeScroll: number | null = null;
let pendingRestore: number | null = null;
export function takeScrollRestore() {
  const y = pendingRestore;
  pendingRestore = null;
  return y;
}

export function useFlightRoute() {
  const [flight, setFlight] = useState(readFlight);
  const [wipe, setWipe] = useState<Wipe | null>(null);
  const current = useRef(flight);

  useEffect(() => {
    const timers: number[] = [];
    const clear = () => timers.splice(0).forEach((t) => clearTimeout(t));

    const onChange = () => {
      const next = readFlight();
      if (next === current.current) return;
      const leavingHome = current.current === null;
      current.current = next;
      if (next) lastFlight = next;
      if (leavingHome) homeScroll = window.scrollY;

      clear();
      const fromLink = performance.now() - lastLinkClick < LINK_WINDOW;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!fromLink || reduced) {
        // voltar/avançar do navegador: sem transição
        if (!fromLink && next === null) pendingRestore = homeScroll;
        setFlight(next);
        setWipe(null);
        return;
      }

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
