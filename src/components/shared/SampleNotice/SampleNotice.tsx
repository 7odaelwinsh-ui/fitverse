import { Info } from 'lucide-react';
import './SampleNotice.css';

export function SampleNotice({ text }: { text: string }) {
  return (
    <div className="sample-notice">
      <Info size={15} />
      <span>{text}</span>
    </div>
  );
}
