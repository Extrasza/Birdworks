import type { CSSProperties } from 'react';
import { useI18n } from '../i18n';
import { WIPE_TIMES, type Wipe } from '../route';
import { FlapText } from './FlapText';
import { PlaneIcon } from './icons';

const BAND = 96; // espessura da faixa, em px

/**
 * Cortina de cor única na troca entre o painel e a página do voo:
 * uma faixa atravessa a tela no meio com o código do voo, abre em altura até cobrir tudo e depois recolhe.
 * Só usa transform (scale), que todo navegador anima liso.
 */
export function WipeOverlay({ wipe }: { wipe: Wipe }) {
  const { t } = useI18n();
  const style = {
    '--band': BAND / window.innerHeight, // espessura da faixa, como fração da altura da tela
    '--line': `${WIPE_TIMES.line}ms`,
    '--fill': `${WIPE_TIMES.fill}ms`,
    '--out': `${WIPE_TIMES.out}ms`,
  } as CSSProperties;

  return (
    <div className={`wipe wipe--${wipe.phase}`} style={style} aria-hidden="true">
      <div className="wipe__fill" />
      {/* Só monta quando a faixa já cruzou a tela, pra animação das letras acontecer à vista */}
      {wipe.phase !== 'line' && (
        <div className="wipe__label">
          <PlaneIcon size={28} className="wipe__plane" />
          <FlapText text={wipe.flight ?? t('projects.board')} />
        </div>
      )}
    </div>
  );
}
