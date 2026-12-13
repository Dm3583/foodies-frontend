import type { ReactNode } from 'react';
import clsx from 'clsx';
import css from './MainTitle.module.css';

type HeadingTag = 'h1' | 'h2' | 'h3';

interface MainTitleProps {
  children: ReactNode;
  as?: HeadingTag;
  id?: string;
  className?: string;
}

export default function MainTitle({
  children,
  as: Tag = 'h2',
  id,
  className,
}: MainTitleProps) {
  return (
    <Tag id={id} className={clsx(css.mainTitle, className)}>
      {children}
    </Tag>
  );
}
