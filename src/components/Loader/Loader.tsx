import clsx from 'clsx';
import css from './Loader.module.css';

type LoaderSize = 'small' | 'medium' | 'large';
type LoaderVariant = 'block' | 'inline' | 'overlay';

interface LoaderProps {
  size?: LoaderSize;
  variant?: LoaderVariant;
  label?: string;
  className?: string;
}

export default function Loader({
  size = 'medium',
  variant = 'block',
  label = 'Loading',
  className,
}: LoaderProps) {
  return (
    <span className={clsx(css.loader, css[variant], className)} role='status'>
      <span className={clsx(css.spinner, css[size])} aria-hidden='true' />
      <span className='visually-hidden'>{label}</span>
    </span>
  );
}
