import { Link } from 'react-router-dom';
import { cta, type Front } from '../content';
import { Arrow } from './LeadForm';
import { Mark } from './Mark';
import { Lines } from './Reveal';

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string[]; lead: string }) {
  return (
    <section className="phero">
      <div className="wrap phero__grid">
        <div>
          <p className="eyebrow" data-reveal><span className="dot" />{eyebrow}</p>
          <Lines as="h1" lines={title} accentLast className="display" />
          <p className="lead" data-reveal style={{ ['--i' as string]: 2 }}>{lead}</p>
        </div>
        <div className="phero__mark" aria-hidden="true">
          <Mark draw />
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="ctaband">
      <div className="wrap">
        <div className="ctaband__card" data-reveal>
          <div className="ctaband__mark" aria-hidden="true"><Mark ink="#FAFAFA" /></div>
          <p className="eyebrow eyebrow--dim"><span className="dot" />{cta.band.eyebrow}</p>
          <Lines lines={cta.band.title} accentLast className="h2" />
          <p className="lead lead--dim" data-reveal style={{ ['--i' as string]: 2 }}>{cta.band.body}</p>
          <div className="ctaband__actions" data-reveal style={{ ['--i' as string]: 3 }}>
            <Link to="/diagnostico-360#agendar" className="btn btn--red btn--lg">{cta.primary}<Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const ICONS: Record<string, string> = {
  pessoas: 'M12 9a4 4 0 1 0 8 0 4 4 0 0 0-8 0M6 27c1.5-5 5.5-8 10-8s8.5 3 10 8',
  sgi: 'M6 8h20M6 16h14M6 24h8M23 20l3 3 5-6',
  digital: 'M5 7h22v15H5zM11 27h10M16 22v5M10 17l4-4 3 3 5-5',
};

export function FrontCard({ f, i, dark = true, expanded = false }: { f: Front; i: number; dark?: boolean; expanded?: boolean }) {
  return (
    <article className={`fcard ${dark ? 'fcard--dark' : ''}`} data-reveal style={{ ['--i' as string]: i }}>
      <div className="fcard__top">
        <svg className="fcard__icon" viewBox="0 0 32 32" aria-hidden="true">
          <path d={ICONS[f.id]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="mono fcard__idx">{f.index}</span>
      </div>
      <h3>{f.title}</h3>
      <p className="fcard__short">{expanded ? f.summary : f.short}</p>
      <ul className="fcard__list">
        {(expanded ? f.services : f.services.slice(0, 4)).map((s) => (
          <li key={s}>{s}</li>
        ))}
        {!expanded && f.services.length > 4 && <li className="fcard__more">+ {f.services.length - 4} serviços</li>}
      </ul>
      {expanded && f.note && <p className="fcard__note">{f.note}</p>}
      {!expanded && (
        <Link to={`/servicos#${f.id}`} className="fcard__link">
          Ver detalhes <Arrow />
        </Link>
      )}
    </article>
  );
}
