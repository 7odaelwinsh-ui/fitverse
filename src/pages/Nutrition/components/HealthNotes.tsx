import { useState } from 'react';
import { ArrowRight, Droplets, Moon, Utensils } from 'lucide-react';
import { nutritionArticles } from '../../../data/nutrition';

const articleIcons = [
  <Utensils key="utensils" size={17} />,
  <Droplets key="droplets" size={17} />,
  <Moon key="moon" size={17} />,
];

export function HealthNotes() {
  const [activeArticle, setActiveArticle] = useState(-1);

  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <span className="eyebrow">READ &amp; REFLECT</span>
          <h2>Health notes.</h2>
        </div>
        <span className="muted">Short guides for curious minds</span>
      </div>

      <div className="article-grid">
        {nutritionArticles.map((item, index) => (
          <article className={`article-card article-${index}`} key={item.id}>
            <div className="article-icon">{articleIcons[index]}</div>
            <span className="eyebrow">{item.label}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <button
              type="button"
              className="text-link"
              onClick={() => setActiveArticle(activeArticle === index ? -1 : index)}
              aria-expanded={activeArticle === index}
            >
              Read the overview <ArrowRight size={14} />
            </button>
          </article>
        ))}
      </div>

      {activeArticle >= 0 && (
        <div className="article-readout" aria-live="polite">
          <span className="eyebrow">{nutritionArticles[activeArticle].label}</span>
          <h3>{nutritionArticles[activeArticle].title}</h3>
          <p>
            {nutritionArticles[activeArticle].desc} Individual needs, access and preferences vary,
            so consider this a place to reflect rather than a set of rules.
          </p>
        </div>
      )}
    </section>
  );
}
