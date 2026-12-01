import { profile } from '../content';
import { useI18n } from '../i18n';
import { Logo, PlaneIcon } from './icons';
import { SectionHeading } from './SectionHeading';

export function BoardingPass() {
  const { t, l } = useI18n();

  return (
    <section id="whoami" className="section">
      <SectionHeading index="01" kicker="whoami" title={t('whoami.title')} />

      <article className="pass">
        <div className="pass__main">
          <header className="pass__head">
            <Logo size={28} />
            <span>{t('whoami.airline')}</span>
          </header>

          <div className="pass__body">
            <div className="pass__route">
              <div className="pass__airport">
                <span className="label">{t('whoami.from')}</span>
                <strong>{profile.from.code}</strong>
                <span>{l(profile.from.name)}</span>
              </div>
              <div className="pass__path" aria-hidden="true">
                <PlaneIcon size={22} />
              </div>
              <div className="pass__airport pass__airport--to">
                <span className="label">{t('whoami.to')}</span>
                <strong>{profile.to.code}</strong>
                <span>{l(profile.to.name)}</span>
              </div>
            </div>

            <div className="pass__passenger">
              <span className="label">{t('whoami.passenger')}</span>
              <strong>{profile.name}</strong>
              <span>{l(profile.role)}</span>
            </div>

            <p className="pass__bio">{l(profile.bio)}</p>

            <div>
              <span className="label">{t('whoami.baggage')}</span>
              <ul className="tags tags--bags">
                {profile.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="pass__stub">
          <dl className="pass__fields">
            {profile.details.map((d) => (
              <div key={d.label.en}>
                <dt className="label">{l(d.label)}</dt>
                {d.lines.map((line, i) => (
                  <dd key={i}>{typeof line === 'string' ? line : l(line)}</dd>
                ))}
              </div>
            ))}
          </dl>
          {profile.cv && (
            <a className="btn btn--primary pass__cv" href={profile.cv} download>
              {t('whoami.cv')}
            </a>
          )}
          <div className="pass__barcode" aria-hidden="true" />
        </aside>
      </article>
    </section>
  );
}
