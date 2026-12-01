import { Droplets, Sparkles, Zap } from 'lucide-react';
import { nutrientTiles } from '../../../data/nutrition';

const tileIcons = {
  zap: <Zap size={18} />,
  sparkles: <Sparkles size={18} />,
  droplets: <Droplets size={18} />,
};

export function NutrientTiles() {
  return (
    <div className="nutrition-tiles">
      {nutrientTiles.map((item) => (
        <article className="info-tile" key={item.title}>
          <div className="tile-icon">{tileIcons[item.iconKey]}</div>
          <span className="eyebrow">{item.tag}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}
