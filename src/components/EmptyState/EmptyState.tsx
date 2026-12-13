import type { ReactNode } from 'react';
import clsx from 'clsx';
import css from './EmptyState.module.css';

interface EmptyStateProps {
  children: ReactNode;
  className?: string;
}

export default function EmptyState({ children, className }: EmptyStateProps) {
  return <p className={clsx(css.emptyState, className)}>{children}</p>;
}
