import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Dumbbell, Footprints, MoveUpRight } from 'lucide-react';
import { featuredProgramsData } from '../../../data/dashboard';

const programIcons = {
  dumbbell: <Dumbbell size={18} />,
  moveUpRight: <MoveUpRight size={18} />,
  footprints: <Footprints size={18} />,
};

export function FeaturedProgramsSection() {
  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <span className="eyebrow">FEATURED TRAINING PROGRAMS</span>
          <h2>Choose a steady next step.</h2>
        </div>
        <Link className="text-link" to="/plans">
          Customize a week <ArrowRight size={14} />
        </Link>
      </div>

      <div className="program-grid">
        {featuredProgramsData.map((program) => (
          <Link to="/plans" className="program-card" key={program.title}>
            <span className="program-icon">{programIcons[program.iconKey]}</span>
            <span className="eyebrow">{program.label}</span>
            <h3>{program.title}</h3>
            <p>{program.text}</p>
            <ArrowUpRight size={14} className="program-arrow" />
          </Link>
        ))}
      </div>
    </section>
  );
}
