import type { ReactNode } from 'react';
import './PageIntro.css';

interface PageIntroProps {
  kicker: string;
  title: ReactNode;
  text: string;
  aside?: ReactNode;
}

export function PageIntro({ kicker, title, text, aside }: PageIntroProps) {
  return (
    <div className="page-intro">
      <div>
        <span className="eyebrow">{kicker}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {aside}
    </div>
  );
}
