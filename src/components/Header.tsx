import { useActiveSection, useScrollProgress, type Theme } from '../hooks';
import { useI18n, type UiKey } from '../i18n';
import { Logo, MoonIcon, PlaneIcon, SunIcon } from './icons';

const SECTIONS = ['whoami', 'projects', 'contact'] as const;
const LABELS: Record<(typeof SECTIONS)[number], UiKey> = {
  whoami: 'nav.whoami',
  projects: 'nav.projects',
  contact: 'nav.contact',
};

type Props = { theme: Theme; onToggleTheme: () => void };

export function Header({ theme, onToggleTheme }: Props) {
  const { t, lang, setLang } = useI18n();
  const progress = useScrollProgress();
  const active = useActiveSection(SECTIONS);
  const pct = `${(progress * 100).toFixed(2)}%`;

  return (
    <header className="cockpit">
      <div className="cockpit__inner">
        <a href="#top" className="brand">
          <Logo size={34} />
          <span className="brand__name">BIRDWORKS</span>
        </a>

        <nav className="nav" aria-label="Main">
          {SECTIONS.map((id, i) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : undefined}>
              <span className="nav__num">0{i + 1}</span>
              {t(LABELS[id])}
            </a>
          ))}
        </nav>

        <div className="controls">
          <div className="seg" role="group" aria-label={t('toggle.lang')}>
            {(['pt', 'en'] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t('toggle.toLight') : t('toggle.toDark')}
            title={theme === 'dark' ? t('toggle.toLight') : t('toggle.toDark')}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>

      <div className="route" aria-hidden="true">
        <div className="route__done" style={{ width: pct }} />
        {/* clamp: o avião (18px, centralizado no ponto) nunca passa da borda da tela */}
        <span className="route__plane" style={{ left: `clamp(10px, ${pct}, calc(100% - 10px))` }}>
          <PlaneIcon size={18} />
        </span>
      </div>
    </header>
  );
}
