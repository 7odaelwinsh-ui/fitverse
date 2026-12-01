import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { SampleNotice } from '../../components/shared/SampleNotice/SampleNotice';
import { SearchBar } from '../../components/shared/SearchBar/SearchBar';
import { supplements } from '../../data/supplements';
import { MedicalDisclaimer } from './components/MedicalDisclaimer';
import { SupplementDetails } from './components/SupplementDetails';
import { SupplementList } from './components/SupplementList';
import './Supplements.css';

export function Supplements() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(supplements[0].id);

  const active = supplements.find((item) => item.id === selected) ?? supplements[0];
  const filtered = supplements.filter((item) =>
    `${item.name} ${item.group} ${item.summary}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <div className="page-wrap">
      <PageIntro
        kicker="EVIDENCE BEFORE HYPE"
        title={
          <>
            Supplements,
            <br />
            <em>with context.</em>
          </>
        }
        text="Explore what research can—and cannot—tell us. Intake references are not a prescription or a supplement dose."
        aside={
          <div className="progress-emblem">
            <ShieldCheck size={25} />
            <span>
              FOOD FIRST
              <br />
              EVIDENCE LED
            </span>
          </div>
        }
      />

      <SampleNotice text="Educational information only, based mainly on U.S. NIH Office of Dietary Supplements and National Academies references. It is not personal medical advice." />

      <section className="section-block supplement-library">
        <div className="section-heading">
          <div>
            <span className="eyebrow">NINE TOPICS · SELECT TO EXPLORE</span>
            <h2>Start with a question.</h2>
          </div>

          <SearchBar
            variant="supplement"
            value={query}
            onChange={setQuery}
            placeholder="Search topics"
            ariaLabel="Search supplements"
          />
        </div>

        <div className="supplement-layout">
          <SupplementList items={filtered} activeId={active.id} onSelect={setSelected} />
          <SupplementDetails supplement={active} />
        </div>
      </section>

      <MedicalDisclaimer />
    </div>
  );
}
