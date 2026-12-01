import { Link } from 'react-router-dom';
import { ArrowRight, CircleHelp } from 'lucide-react';

export function NotFound() {
  return (
    <div className="page-wrap empty-state">
      <CircleHelp size={28} />
      <h1>That page isn&apos;t in this universe.</h1>
      <p>Return to your dashboard or choose another section.</p>
      <Link to="/dashboard" className="button">
        Go to home <ArrowRight size={14} />
      </Link>
    </div>
  );
}
