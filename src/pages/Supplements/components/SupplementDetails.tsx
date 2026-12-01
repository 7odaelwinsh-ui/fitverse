import { ArrowUpRight } from 'lucide-react';
import type { Supplement } from '../../../types/supplement';

export function SupplementDetails({ supplement }: { supplement: Supplement }) {
  return (
    <article className="supplement-detail" aria-live="polite">
      <div className="supplement-detail-head">
        <span className="category-pill">{supplement.group}</span>
        <h2>{supplement.name}</h2>
        <p>{supplement.summary}</p>
      </div>

      <div className="supplement-detail-grid">
        <section>
          <h3>What research suggests</h3>
          <p>{supplement.evidence}</p>
          <h3>Who might consider it</h3>
          <p>{supplement.uses}</p>
          <h3>Food sources</h3>
          <p>{supplement.foodSources}</p>
        </section>

        <aside>
          <div className="intake-card">
            <span className="eyebrow">REFERENCE INTAKE · NOT A DOSE</span>
            <ul>
              {supplement.intake.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
            <p>{supplement.intakeNote}</p>
          </div>

          <h3>Safety notes</h3>
          <ul className="caution-list">
            {supplement.cautions.map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>

          <h3>Interactions</h3>
          <p>{supplement.interactions}</p>
        </aside>
      </div>

      <div className="supplement-sources">
        <span className="eyebrow">AUTHORITATIVE SOURCES</span>
        {supplement.sources.map((source) => (
          <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
            {source.label} <ArrowUpRight size={13} />
          </a>
        ))}
      </div>
    </article>
  );
}
