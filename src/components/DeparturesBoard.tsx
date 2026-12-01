import { useState } from 'react';
import { projectKinds, projects } from '../content';
import { useClock } from '../hooks';
import { useI18n } from '../i18n';
import { flightHref, getLastFlight } from '../route';
import { FlapText } from './FlapText';
import { PlaneIcon } from './icons';
import { SectionHeading } from './SectionHeading';

// Quantas tecnologias aparecem no painel antes do "+N"
const STACK_MAX = 4;

export function DeparturesBoard() {
  const { t, l } = useI18n();
  const time = useClock();
  const [active, setActive] = useState(() => getLastFlight() ?? projects[0]?.code);
  const [swapped, setSwapped] = useState(false); // só anima a troca de imagem depois de interagir
  const current = projects.find((p) => p.code === active) ?? projects[0];

  const select = (code: string) => {
    setActive(code);
    setSwapped(true);
  };

  return (
    <section id="projects" className="section">
      <SectionHeading
        index="02"
        kicker={t('nav.projects')}
        title={t('projects.title')}
        subtitle={t('projects.subtitle')}
      />

      <div className="departures">
        <div className="board">
          <div className="board__top">
            <span className="board__title">
              <PlaneIcon size={20} className="board__icon" />
              <FlapText text={t('projects.board')} />
            </span>
            <span className="board__clock">{time}</span>
          </div>

          <div className="board__table">
            <div className="board__head" aria-hidden="true">
              <span>{t('projects.col.flight')}</span>
              <span>{t('projects.col.dest')}</span>
              <span className="c-stack">{t('projects.col.stack')}</span>
              <span className="c-year">{t('projects.col.year')}</span>
            </div>

            <ul className="board__rows">
              {projects.map((p) => (
                <li key={p.code} className={p.code === current?.code ? 'is-active' : undefined}>
                  <a
                    className="board__row"
                    href={flightHref(p.code)}
                    onMouseEnter={() => select(p.code)}
                    onFocus={() => select(p.code)}
                    onClick={() => setActive(p.code)}
                  >
                    <span className="c-flight">
                      <FlapText text={p.code} />
                    </span>
                    <span className="c-dest">
                      <img className="c-thumb" src={p.cover} alt="" loading="lazy" />
                      <span className="c-dest__text">
                        <FlapText text={p.name.toUpperCase()} />
                        <span className="c-kind">{l(projectKinds[p.kind])}</span>
                      </span>
                    </span>
                    <span className="c-stack">
                      {p.stack.slice(0, STACK_MAX).map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                      {p.stack.length > STACK_MAX && <span>+{p.stack.length - STACK_MAX}</span>}
                    </span>
                    <span className="c-year">
                      <FlapText text={p.year} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="board__hint">{t('projects.hint')}</p>
        </div>

        {current && (
          <aside className="cabin" aria-label={t('projects.window')}>
            <a className="porthole" href={flightHref(current.code)} tabIndex={-1} aria-hidden="true">
              <img
                key={current.code}
                className={`porthole__img${swapped ? ' is-swap' : ''}`}
                src={current.cover} alt="" />
            </a>
            <div className="cabin__info" key={current.code}>
              <span className="cabin__meta">
                <span className="label">
                  {current.code} · {current.year}
                </span>
                <span className="kind">{l(projectKinds[current.kind])}</span>
              </span>
              <strong className="cabin__name">{current.name}</strong>
              <p className="cabin__summary">{l(current.summary)}</p>
              <a className="btn btn--primary cabin__cta" href={flightHref(current.code)}>
                {t('projects.view')} <PlaneIcon size={16} className="cabin__plane" />
              </a>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
