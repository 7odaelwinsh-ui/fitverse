import { Sun } from 'lucide-react';
import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { SampleNotice } from '../../components/shared/SampleNotice/SampleNotice';
import { HealthNotes } from './components/HealthNotes';
import { NutrientTiles } from './components/NutrientTiles';
import { NutritionFaq } from './components/NutritionFaq';
import { NutritionHero } from './components/NutritionHero';
import { RecoveryFoundations } from './components/RecoveryFoundations';
import './Nutrition.css';

export function Nutrition() {
  return (
    <div className="page-wrap">
      <PageIntro
        kicker="HEALTH, WITHOUT THE NOISE"
        title={
          <>
            Nourish the whole
            <br />
            <em>picture.</em>
          </>
        }
        text="Clear, grounded education for food, hydration, recovery and the everyday choices around training."
        aside={
          <div className="nutrition-orbit">
            <Sun size={22} />
            <span>
              CARE
              <br />
              OVER RULES
            </span>
          </div>
        }
      />

      <SampleNotice text="General education only, not individualized nutrition or medical advice. Needs vary across people and life stages." />

      <NutritionHero />
      <NutrientTiles />
      <RecoveryFoundations />
      <HealthNotes />
      <NutritionFaq />
    </div>
  );
}
