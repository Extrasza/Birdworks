import { useEffect } from 'react';
import { projects, type Block } from '../content';
import { useI18n } from '../i18n';
import { flightHref } from '../route';
import { ArrowUpRight, PlaneIcon } from './icons';

export function FlightPage({ code }: { code: string }) {
  const { t, l } = useI18n();
  const index = projects.findIndex((p) => p.code === code);
  const project = projects[index];
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;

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

  return (
    <article className="flight">
      <a className="flight__back" href="#projects">
        ← {t('flight.back')}
      </a>

      <header className="flight__head">
        <p className="kicker">
          {t('flight.flight')} {project.code} · {t('flight.landed')} {project.year}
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
                {t('projects.live')} <ArrowUpRight size={16} />
              </a>
            )}
            {project.repo && (
              <a className="btn btn--ghost" href={project.repo} target="_blank" rel="noopener noreferrer">
                {t('projects.code')} <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
      </header>

      <img className="flight__cover" src={project.cover} alt="" />

      <div className="flight__body">
        {project.body.map((block, i) => (
          <FlightBlock key={i} block={block} />
        ))}
      </div>

      {next && (
        <a className="flight__next" href={flightHref(next.code)}>
          <span className="label">{t('flight.next')}</span>
          <span className="flight__next-row">
            <img src={next.cover} alt="" loading="lazy" />
            <span>
              <strong>{next.name}</strong>
              <span className="flight__next-code">{next.code}</span>
            </span>
            <PlaneIcon size={22} className="flight__next-plane" />
          </span>
        </a>
      )}
    </article>
  );
}

function FlightBlock({ block }: { block: Block }) {
  const { l } = useI18n();

  switch (block.type) {
    case 'text':
      return <p className="flight__text">{l(block.text)}</p>;
    case 'image':
      return (
        <figure className="flight__figure">
          <img src={block.src} alt={block.caption ? l(block.caption) : ''} loading="lazy" />
          {block.caption && <figcaption>{l(block.caption)}</figcaption>}
        </figure>
      );
    case 'gallery':
      return (
        <div className="flight__gallery">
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
