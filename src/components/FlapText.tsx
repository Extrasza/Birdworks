/**
 * Texto estilo painel de aeroporto (split-flap): cada letra "vira" quando o texto muda.
 * As letras são agrupadas por palavra, pra quebrar linha só entre palavras.
 */
export function FlapText({ text }: { text: string }) {
  let index = 0;
  return (
    <span className="flap">
      <span className="sr-only">{text}</span>
      {text.split(' ').map((word, w) => {
        const start = index;
        index += word.length + 1;
        return (
          <span key={`${text}-${w}`} className="flap__word" aria-hidden="true">
            {Array.from(word).map((ch, i) => (
              <span key={i} className="flap__ch" style={{ animationDelay: `${(start + i) * 22}ms` }}>
                {ch}
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}
