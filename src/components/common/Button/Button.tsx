import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../../utils/helpers';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'text';
  size?: 'default' | 'small';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'default',
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const baseClass =
    variant === 'text'
      ? 'text-link'
      : cn('button', variant === 'outline' && 'button-outline', size === 'small' && 'button-small');

  return (
    <button type={type} className={cn(baseClass, className)} {...rest}>
      {children}
    </button>
  );
}
