import { useEffect, useState } from 'react';

// Rotas por hash (#/voo/BW-101) — funcionam no GitHub Pages sem configuração de servidor.
const FLIGHT_PREFIX = '#/voo/';

export const flightHref = (code: string) => `${FLIGHT_PREFIX}${encodeURIComponent(code)}`;

/** Código do voo aberto na URL, ou null quando estamos na página inicial. */
export function useFlightRoute() {
  const read = () =>
    location.hash.startsWith(FLIGHT_PREFIX) ? decodeURIComponent(location.hash.slice(FLIGHT_PREFIX.length)) : null;
  const [flight, setFlight] = useState(read);

  useEffect(() => {
    const onChange = () => setFlight(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return flight;
}
