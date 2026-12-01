import { ShieldCheck } from 'lucide-react';

export function MedicalDisclaimer() {
  return (
    <div className="medical-disclaimer">
      <ShieldCheck size={17} />
      <p>
        <b>Before using a supplement:</b> Ask a qualified healthcare professional, particularly if you
        are under 18, pregnant or breastfeeding, have a health condition, or take medication. Needs
        and risks differ; ULs are not targets, and a clinician may prescribe therapeutic doses for a
        diagnosed condition.
      </p>
    </div>
  );
}
