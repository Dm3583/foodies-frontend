import { Link } from 'react-router-dom';
import css from './PathInfo.module.css';

interface PathInfoProps {
  currentPage: string;
  className?: string;
}

// Universal breadcrumbs: "Home / <current page>"
export default function PathInfo({ currentPage, className }: PathInfoProps) {
  return (
    <nav className={className} aria-label='Breadcrumbs'>
      <ol className={css.list}>
        <li>
          <Link to='/' className={css.link}>
            Home
          </Link>
        </li>
        <li className={css.separator} aria-hidden='true'>
          /
        </li>
        <li className={css.current} aria-current='page'>
          {currentPage}
        </li>
      </ol>
    </nav>
  );
}
