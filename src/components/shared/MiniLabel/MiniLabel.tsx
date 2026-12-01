import type { ReactNode } from 'react';

export function MiniLabel({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <span className="mini-label">
      {icon}
      {children}
    </span>
  );
}
