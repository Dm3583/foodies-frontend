import { Link } from 'react-router-dom';
import clsx from 'clsx';
import css from './PathInfo.module.css';

interface PathInfoProps {
  current: string;
  className?: string;
}

export default function PathInfo({ current, className }: PathInfoProps) {
  return (
    <nav className={clsx(css.pathInfo, className)} aria-label='Breadcrumbs'>
      <ol>
        <li className={css.item}>
          <Link to='/' className={css.link}>
            Home
          </Link>
        </li>
        <li className={css.item}>
          <span className={css.separator} aria-hidden='true'>
            /
          </span>
          <span className={css.current} aria-current='page'>
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}
