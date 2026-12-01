type Props = { index: string; kicker: string; title: string; subtitle?: string };

export function SectionHeading({ index, kicker, title, subtitle }: Props) {
  return (
    <div className="section-heading">
      <p className="kicker">
        <span className="kicker__num">{index}</span> // {kicker}
      </p>
      <h2>{title}</h2>
      {subtitle && <p className="section-heading__sub">{subtitle}</p>}
    </div>
  );
}
