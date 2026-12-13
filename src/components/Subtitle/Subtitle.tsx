import type { ReactNode } from 'react';
import clsx from 'clsx';
import css from './Subtitle.module.css';

interface SubtitleProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export default function Subtitle({ children, id, className }: SubtitleProps) {
  return (
    <p id={id} className={clsx(css.subtitle, className)}>
      {children}
    </p>
  );
}
