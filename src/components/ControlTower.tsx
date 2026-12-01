import { useEffect, useState } from 'react';
import { profile, socials } from '../content';
import { useI18n } from '../i18n';
import { ArrowUpRight } from './icons';
import { SectionHeading } from './SectionHeading';

export function ControlTower() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      /* clipboard bloqueado: o link mailto ainda funciona */
    }
  };

  return (
    <section id="contact" className="section">
      <SectionHeading
        index="03"
        kicker={t('nav.contact')}
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
      />

      <div className="tower">
        <div className="tower__primary">
          <span className="label">
            <span className="tower__led" aria-hidden="true" /> {t('contact.primary')}
          </span>
          <a className="tower__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="tower__actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              {t('contact.send')}
            </a>
            <button type="button" className="btn btn--ghost" onClick={copy} aria-live="polite">
              {copied ? t('contact.copied') : t('contact.copy')}
            </button>
          </div>
        </div>

        <ul className="channels">
          {socials.map((s) => (
            <li key={s.label}>
              <a className="channel" href={s.url} target="_blank" rel="noopener noreferrer">
                <span className="channel__freq">
                  {s.freq}
                  <small>MHz</small>
                </span>
                <span className="channel__info">
                  <strong>{s.label}</strong>
                  <span>{s.handle}</span>
                </span>
                <ArrowUpRight className="channel__arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
