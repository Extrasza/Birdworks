import { useEffect } from 'react';
import { projectKinds, projects, type Block } from '../content';
import { useI18n, type Localized } from '../i18n';
import { ArrowUpRight } from './icons';

export function FlightPage({ code }: { code: string }) {
  const { t, l } = useI18n();
  const index = projects.findIndex((p) => p.code === code);
  const project = projects[index];

  useEffect(() => {
    if (!project) return;
    const previous = document.title;
    document.title = `${project.name} · Birdworks`;
    return () => {
      document.title = previous;
    };
  }, [project]);

  if (!project) {
    return (
      <article className="flight">
        <a className="flight__back" href="#projects">
          ← {t('flight.back')}
        </a>
        <p className="flight__lead">{t('flight.notFound')}</p>
      </article>
    );
  }

  // Títulos de seção são numerados sozinhos (01, 02...), na ordem em que aparecem.
  let heading = 0;

  return (
    <article className="flight">
      <a className="flight__back" href="#projects">
        ← {t('flight.back')}
      </a>

      <header className="flight__head">
        <p className="kicker">
          {t('flight.flight')} {project.code} · {t('flight.landed')} {project.year}
          <span className="kind">{l(projectKinds[project.kind])}</span>
        </p>
        <h1>{project.name}</h1>
        <p className="flight__lead">{l(project.summary)}</p>
        <ul className="tags">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {(project.repo || project.live) && (
          <div className="flight__links">
            {project.live && (
              <a className="btn btn--primary" href={project.live} target="_blank" rel="noopener noreferrer">
                {project.liveLabel ? l(project.liveLabel) : t('projects.live')} <ArrowUpRight size={16} />
              </a>
            )}
            {project.repo && (
              <a className="btn btn--ghost" href={project.repo} target="_blank" rel="noopener noreferrer">
                {project.repoLabel ? l(project.repoLabel) : t('projects.code')} <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
      </header>

      {project.facts && project.facts.length > 0 && (
        <dl className="flight__facts">
          {project.facts.map((f) => (
            <div key={f.label.en}>
              <dt className="label">{l(f.label)}</dt>
              <dd>{text(f.value, l)}</dd>
            </div>
          ))}
        </dl>
      )}

      <img className="flight__cover" src={project.cover} alt="" />

      <div className="flight__body">
        {project.body.map((block, i) => (
          <FlightBlock key={i} block={block} number={block.type === 'heading' ? ++heading : 0} />
        ))}
      </div>

    </article>
  );
}

const text = (value: string | Localized, l: (v: Localized) => string) => (typeof value === 'string' ? value : l(value));

function FlightBlock({ block, number }: { block: Block; number: number }) {
  const { l } = useI18n();

  switch (block.type) {
    case 'heading':
      return (
        <h2 className="flight__h2">
          <span>{String(number).padStart(2, '0')}</span>
          {l(block.title)}
        </h2>
      );
    case 'text':
      return <p className="flight__text">{l(block.text)}</p>;
    case 'image':
      return (
        <figure className="flight__figure flight__figure--wide">
          <img src={block.src} alt={block.caption ? l(block.caption) : ''} loading="lazy" />
          {block.caption && <figcaption>{l(block.caption)}</figcaption>}
        </figure>
      );
    case 'split':
      return (
        <div className={`flight__split${block.reverse ? ' flight__split--reverse' : ''}`}>
          <figure className="flight__figure">
            <img src={block.src} alt={block.caption ? l(block.caption) : ''} loading="lazy" />
            {block.caption && <figcaption>{l(block.caption)}</figcaption>}
          </figure>
          <p className="flight__text">{l(block.text)}</p>
        </div>
      );
    case 'gallery':
      return (
        <div className={`flight__gallery${block.phones ? ' flight__gallery--phones' : ''}`}>
          {block.images.map((im) => (
            <figure className="flight__figure" key={im.src}>
              <img src={im.src} alt={im.caption ? l(im.caption) : ''} loading="lazy" />
              {im.caption && <figcaption>{l(im.caption)}</figcaption>}
            </figure>
          ))}
        </div>
      );
    case 'link':
      return (
        <a className="flight__linkblock" href={block.url} target="_blank" rel="noopener noreferrer">
          {l(block.label)} <ArrowUpRight size={18} />
        </a>
      );
  }
}
