import { profile } from '../content';
import { useI18n } from '../i18n';
import { Logo } from './icons';

export function Hero() {
  const { t, l } = useI18n();

  return (
    <section id="top" className="hero">
      <div className="hero__inner">
        <div className="hero__text">
          <p className="kicker">{t('hero.kicker')}</p>
          <h1>{t('hero.title')}</h1>
          <p className="hero__lead">{l(profile.tagline)}</p>
          <div className="hero__cta">
            <a href="#whoami" className="btn btn--primary">
              {t('hero.cta1')}
            </a>
            <a href="#projects" className="btn btn--ghost">
              {t('hero.cta2')}
            </a>
          </div>
        </div>

        <div className="hero__art">
          <div className="hero__ring" />
          <div className="hero__ring hero__ring--2" />
          <Logo className="hero__logo" label="Birdworks" />
        </div>
      </div>

      <a href="#whoami" className="hero__scroll">
        {t('hero.scroll')} <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
