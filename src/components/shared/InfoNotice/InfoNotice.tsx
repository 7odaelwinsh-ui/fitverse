import { Info } from 'lucide-react';
import './InfoNotice.css';

export function InfoNotice({ text }: { text: string }) {
  return (
    <div className="info-notice">
      <Info size={15} />
      <span>{text}</span>
    </div>
  );
}
