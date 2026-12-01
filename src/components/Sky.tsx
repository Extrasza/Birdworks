// Fundo fixo: sol + nuvens de dia, lua + estrelas de noite. Tudo decorativo.

// Pseudo-aleatório determinístico, pra as estrelas não mudarem a cada render.
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const STARS = Array.from({ length: 90 }, (_, i) => ({
  left: rand(i + 1) * 100,
  top: rand(i + 101) * 70,
  size: rand(i + 201) < 0.85 ? 2 : 3,
  delay: rand(i + 301) * 4,
}));

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__stars">
        {STARS.map((s, i) => (
          <span
            key={i}
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>
      <div className="sky__orb" />
      <div className="cloud cloud--1" />
      <div className="cloud cloud--2" />
      <div className="cloud cloud--3" />
      <div className="cloud cloud--4" />
      <div className="cloud cloud--5" />
    </div>
  );
}
