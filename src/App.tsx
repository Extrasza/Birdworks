import { useLayoutEffect } from 'react';
import { BoardingPass } from './components/BoardingPass';
import { ControlTower } from './components/ControlTower';
import { DeparturesBoard } from './components/DeparturesBoard';
import { FlightPage } from './components/FlightPage';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Sky } from './components/Sky';
import { WipeOverlay } from './components/WipeOverlay';
import { useTheme } from './hooks';
import { useI18n } from './i18n';
import { takeScrollRestore, useFlightRoute } from './route';

export default function App() {
  const { theme, toggle } = useTheme();
  const { t } = useI18n();
  const { flight, wipe } = useFlightRoute();

  // Ao trocar de página: voo abre no topo; voltando pra home, rola até a seção do link (#projects etc.).
  useLayoutEffect(() => {
    const restore = takeScrollRestore();
    if (flight) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (restore !== null) {
      window.scrollTo({ top: restore, behavior: 'instant' });
    } else {
      const id = location.hash.slice(1);
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    }
  }, [flight]);

  return (
    <>
      <Sky />
      <Header key={flight ? 'flight' : 'home'} theme={theme} onToggleTheme={toggle} />
      <main>
        {flight ? (
          <FlightPage code={flight} />
        ) : (
          <>
            <Hero />
            <BoardingPass />
            <DeparturesBoard />
            <ControlTower />
          </>
        )}
      </main>
      <footer className="footer">
        <p>{t('footer.thanks')}</p>
        <p className="footer__meta">
          © {new Date().getFullYear()} Birdworks · <a href="#top">{t('footer.top')} ↑</a>
        </p>
      </footer>
      {wipe && <WipeOverlay wipe={wipe} />}
    </>
  );
}
