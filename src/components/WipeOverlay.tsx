import type { CSSProperties } from 'react';
import { useI18n } from '../i18n';
import { WIPE_TIMES, type Wipe } from '../route';
import { FlapText } from './FlapText';
import { PlaneIcon } from './icons';

const BAND = 96; // px

export function WipeOverlay({ wipe }: { wipe: Wipe }) {
  const { t } = useI18n();
  const style = {
    '--band': BAND / window.innerHeight,
    '--line': `${WIPE_TIMES.line}ms`,
    '--fill': `${WIPE_TIMES.fill}ms`,
    '--out': `${WIPE_TIMES.out}ms`,
  } as CSSProperties;

  return (
    <div className={`wipe wipe--${wipe.phase}`} style={style} aria-hidden="true">
      <div className="wipe__fill" />
      {wipe.phase !== 'line' && (
        <div className="wipe__label">
          <PlaneIcon size={28} className="wipe__plane" />
          <FlapText text={wipe.flight ?? t('projects.board')} />
        </div>
      )}
    </div>
  );
}
