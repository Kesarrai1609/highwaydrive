import { HTMLAttributes } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error';
}

export const Badge = ({ variant = 'default', className = '', children, ...props }: BadgeProps) => {
  const variants = {
    default: 'bg-muted text-muted-foreground',
    success: 'bg-accent/10 text-accent',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-destructive/10 text-destructive'
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
